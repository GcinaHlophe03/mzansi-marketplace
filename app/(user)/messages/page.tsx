"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  getMyConversations,
  getConversationMessages,
  sendMessage,
  ConversationDto,
  MessageDto,
} from '@/services/chatService';
import { useAuth } from '@/hooks/useAuth';

export default function MessagesPage() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<ConversationDto[]>([]);
  const [activeConv, setActiveConv] = useState<ConversationDto | null>(null);
  const [messages, setMessages] = useState<MessageDto[]>([]);
  const [newMsg, setNewMsg] = useState('');
  const [loading, setLoading] = useState(true);
  const [sendingMsg, setSendingMsg] = useState(false);

  useEffect(() => {
    async function load() {
      if (!user) return;
      try {
        const data = await getMyConversations();
        setConversations(data || []);
        if (data && data.length > 0) {
          setActiveConv(data[0]);
        }
      } catch (err) {
        console.error("Failed to load conversations", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  useEffect(() => {
    async function loadMessages() {
      if (!activeConv) return;
      try {
        const msgs = await getConversationMessages(activeConv.id);
        setMessages(msgs || []);
      } catch (err) {
        console.error("Failed to load messages", err);
        setMessages([]);
      }
    }
    loadMessages();

    // Auto-poll for new messages every 3 seconds
    const interval = setInterval(loadMessages, 3000);
    return () => clearInterval(interval);
  }, [activeConv]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!newMsg.trim() || !activeConv) return;
    setSendingMsg(true);
    try {
      const sent = await sendMessage({ conversationId: activeConv.id, content: newMsg.trim() });
      setMessages(prev => [...prev, sent]);
      setNewMsg('');
    } catch (err) {
      console.error("Failed to send message", err);
    } finally {
      setSendingMsg(false);
    }
  }

  if (!user && !loading) {
    return (
      <main className="min-h-screen bg-background py-20 flex items-center justify-center">
        <div className="card max-w-md w-full text-center p-10 shadow-lg">
          <h1 className="text-2xl font-bold mb-4">Please Sign In</h1>
          <p className="text-stone-600 mb-6">You need to be signed in to view your messages.</p>
          <Link href="/login" className="btn btn-primary">Sign In</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background py-12">
      <div className="container">
        <h1 className="text-3xl font-bold text-stone-900 mb-6 flex items-center gap-2">
          <svg className="w-8 h-8 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          Messages
        </h1>

        {loading ? (
          <div className="skeleton h-[500px] rounded-2xl border border-border" />
        ) : conversations.length === 0 ? (
          <div className="text-center py-24 px-4 bg-white rounded-3xl border border-border shadow-sm max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 text-green-300 rounded-full mb-4">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-stone-900 mb-2">No messages yet</h2>
            <p className="text-stone-500 mb-6">Start a conversation by visiting a business profile.</p>
            <Link href="/businesses" className="btn btn-primary">Browse Businesses</Link>
          </div>
        ) : (
          <div className="card p-0 overflow-hidden flex h-[600px] shadow-xl border border-border">
            {/* Sidebar: Conversations list */}
            <div className="w-80 border-r border-border flex flex-col bg-stone-50 flex-shrink-0">
              <div className="p-4 border-b border-border">
                <p className="text-xs font-bold uppercase tracking-widest text-stone-500">Conversations</p>
              </div>
              <div className="overflow-y-auto flex-1">
                {conversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => setActiveConv(conv)}
                    className={`w-full text-left px-4 py-4 border-b border-border hover:bg-white transition-colors flex items-start gap-3 ${activeConv?.id === conv.id ? 'bg-white border-l-4 border-l-green-600' : ''}`}
                  >
                    <div className="avatar w-10 h-10 flex-shrink-0 text-base">
                      {(conv.businessName || 'B').charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-stone-900 text-sm truncate">{conv.businessName || 'Business'}</p>
                      {conv.lastMessage && (
                        <p className="text-xs text-stone-500 truncate mt-0.5">{conv.lastMessage}</p>
                      )}
                      {conv.lastMessageAt && (
                        <p className="text-xs text-stone-400 mt-1">
                          {new Date(conv.lastMessageAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    {(conv.unreadCount ?? 0) > 0 && (
                      <span className="w-5 h-5 bg-green-600 text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
                        {conv.unreadCount}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Main chat area */}
            <div className="flex-1 flex flex-col bg-white">
              {activeConv ? (
                <>
                  {/* Chat header */}
                  <div className="p-4 border-b border-border bg-stone-50 flex items-center gap-3">
                    <div className="avatar">
                      {(activeConv.businessName || 'B').charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-stone-900">{activeConv.businessName || 'Business'}</p>
                      <p className="text-xs text-green-600 font-medium">● Online</p>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {messages.length === 0 ? (
                      <div className="text-center text-stone-400 mt-12">
                        <svg className="w-12 h-12 mx-auto mb-3 text-stone-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <p>No messages yet. Send the first one!</p>
                      </div>
                    ) : (
                      messages.map((msg) => {
                        const isMine = msg.senderId === user?.userId;
                        return (
                          <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                              isMine
                                ? 'bg-green-700 text-white rounded-br-sm'
                                : 'bg-stone-100 text-stone-900 rounded-bl-sm'
                            }`}>
                              {msg.content}
                              <p className={`text-xs mt-1 ${isMine ? 'text-green-200' : 'text-stone-400'}`}>
                                {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Message input */}
                  <form onSubmit={handleSend} className="p-4 border-t border-border flex items-center gap-3 bg-stone-50">
                    <input
                      type="text"
                      value={newMsg}
                      onChange={e => setNewMsg(e.target.value)}
                      placeholder="Type your message..."
                      className="input flex-1 py-2.5"
                      disabled={sendingMsg}
                    />
                    <button
                      type="submit"
                      disabled={sendingMsg || !newMsg.trim()}
                      className="btn btn-primary px-5 py-2.5 shadow-sm"
                    >
                      {sendingMsg ? (
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      )}
                    </button>
                  </form>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-stone-400">
                  Select a conversation to start chatting
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
