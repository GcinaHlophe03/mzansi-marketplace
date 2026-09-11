"use client";

import React, { useEffect, useState } from 'react';
import { getBusinesses } from '@/services/businessService';
import { getMyConversations, getConversationMessages, sendMessage, ConversationDto, MessageDto } from '@/services/chatService';
import { useAuth } from '@/hooks/useAuth';

export default function DashboardMessagesPage() {
  const { user } = useAuth();
  const [myBusiness, setMyBusiness] = useState<any>(null);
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
        const allBiz = await getBusinesses().catch(() => []);
        const mine = allBiz.find((b: any) => b.ownerId === user.userId);
        setMyBusiness(mine);

        if (mine) {
          const data = await getMyConversations();
          const myBusinessConvs = data?.filter(c => c.businessId === mine.id) || [];
          setConversations(myBusinessConvs);
          if (myBusinessConvs.length > 0) {
            setActiveConv(myBusinessConvs[0]);
          }
        }
      } catch (err) {
        console.error("Failed to load business conversations", err);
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

    // Auto-poll every 3 seconds for live customer messages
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

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto h-[calc(100vh-80px)] flex flex-col">
      <h1 className="text-3xl font-bold text-stone-900 mb-2">Customer Messages</h1>
      <p className="text-stone-500 mb-6">Communicate directly with your customers.</p>

      {loading ? (
        <div className="skeleton flex-1 rounded-2xl border border-stone-200" />
      ) : conversations.length === 0 ? (
        <div className="card bg-white shadow-sm flex-1 flex flex-col items-center justify-center border-dashed border-stone-300">
          <div className="text-5xl mb-4">💬</div>
          <h2 className="text-xl font-bold text-stone-900 mb-2">No messages yet</h2>
          <p className="text-stone-500 mb-6 text-center max-w-md">
            When customers message your business, their conversations will appear here.
          </p>
        </div>
      ) : (
        <div className="card p-0 flex-1 flex overflow-hidden shadow-sm border border-stone-200">
          {/* Sidebar */}
          <div className="w-80 border-r border-stone-200 flex flex-col bg-stone-50 flex-shrink-0">
            <div className="p-4 border-b border-stone-200 bg-white">
              <h2 className="font-bold text-stone-900">Conversations</h2>
            </div>
            <div className="overflow-y-auto flex-1">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setActiveConv(conv)}
                  className={`w-full text-left px-4 py-4 border-b border-stone-200 hover:bg-white transition-colors flex items-start gap-3 ${
                    activeConv?.id === conv.id ? 'bg-white border-l-4 border-l-green-600' : ''
                  }`}
                >
                  <div className="avatar w-10 h-10 flex-shrink-0 bg-stone-200 text-stone-600 text-base">
                    U
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-stone-900 text-sm truncate">Customer</p>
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

          {/* Main chat */}
          <div className="flex-1 flex flex-col bg-white">
            {activeConv ? (
              <>
                {/* Header */}
                <div className="p-4 border-b border-stone-200 bg-white flex items-center gap-3">
                  <div className="avatar bg-stone-200 text-stone-600">
                    U
                  </div>
                  <div>
                    <p className="font-bold text-stone-900">Customer</p>
                    <p className="text-xs text-green-600 font-medium">● Online</p>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.length === 0 ? (
                    <div className="text-center text-stone-400 mt-12">
                      <p>No messages yet. Say hello!</p>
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

                {/* Input */}
                <form onSubmit={handleSend} className="p-4 border-t border-stone-200 flex items-center gap-3 bg-stone-50">
                  <input
                    type="text"
                    value={newMsg}
                    onChange={e => setNewMsg(e.target.value)}
                    placeholder="Type your reply..."
                    className="input flex-1 py-2.5"
                    disabled={sendingMsg}
                  />
                  <button
                    type="submit"
                    disabled={sendingMsg || !newMsg.trim()}
                    className="btn btn-primary px-5 py-2.5 shadow-sm"
                  >
                    Send
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-stone-400">
                Select a conversation
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
