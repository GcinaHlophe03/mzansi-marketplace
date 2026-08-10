"use client";

import React, { useState } from 'react';

type Ticket = {
  id: string;
  subject: string;
  customer: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  priority: 'High' | 'Normal' | 'Low';
  date: string;
};

export default function AdminSupportPage() {
  const [tickets, setTickets] = useState<Ticket[]>([
    { id: 'TKT-1042', subject: 'Cannot access my business dashboard', customer: 'john@example.com', status: 'Open', priority: 'High', date: '2026-08-10' },
    { id: 'TKT-1041', subject: 'Question about premium subscription', customer: 'sarah.m@gmail.com', status: 'In Progress', priority: 'Normal', date: '2026-08-09' },
    { id: 'TKT-1040', subject: 'How do I update my banking details?', customer: 'durban.spices@test.com', status: 'Resolved', priority: 'Normal', date: '2026-08-08' },
    { id: 'TKT-1039', subject: 'Report a fake review', customer: 'kasi.tech@example.com', status: 'Open', priority: 'High', date: '2026-08-08' },
  ]);

  const [activeTicket, setActiveTicket] = useState<Ticket | null>(null);
  const [replyText, setReplyText] = useState('');

  function handleStatusChange(id: string, newStatus: Ticket['status']) {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t));
    if (activeTicket?.id === id) {
      setActiveTicket(prev => prev ? { ...prev, status: newStatus } : null);
    }
  }

  function handleReply(e: React.FormEvent) {
    e.preventDefault();
    if (!replyText.trim() || !activeTicket) return;
    alert(`Reply sent to ${activeTicket.customer}`);
    setReplyText('');
  }

  return (
    <div className="p-6 md:p-10 h-[calc(100vh-80px)] flex flex-col">
      <h1 className="text-3xl font-bold text-stone-900 mb-2">Support Tickets</h1>
      <p className="text-stone-500 mb-6">Manage customer and business owner support requests.</p>
      
      <div className="card p-0 flex-1 flex overflow-hidden shadow-sm border border-stone-200">
        {/* Ticket List Sidebar */}
        <div className="w-96 border-r border-stone-200 flex flex-col bg-stone-50 flex-shrink-0">
          <div className="p-4 border-b border-stone-200 bg-white">
            <input type="text" placeholder="Search tickets..." className="input py-2 text-sm" />
          </div>
          <div className="overflow-y-auto flex-1">
            {tickets.map(ticket => (
              <button
                key={ticket.id}
                onClick={() => setActiveTicket(ticket)}
                className={`w-full text-left p-4 border-b border-stone-200 hover:bg-white transition-colors ${
                  activeTicket?.id === ticket.id ? 'bg-white border-l-4 border-l-green-600' : ''
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-mono text-stone-500">{ticket.id}</span>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    ticket.status === 'Open' ? 'bg-red-100 text-red-700' :
                    ticket.status === 'In Progress' ? 'bg-amber-100 text-amber-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {ticket.status}
                  </span>
                </div>
                <h3 className="font-semibold text-stone-900 text-sm mb-1 truncate">{ticket.subject}</h3>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-stone-500 truncate">{ticket.customer}</span>
                  <span className="text-xs text-stone-400 flex-shrink-0">{new Date(ticket.date).toLocaleDateString()}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Ticket Details area */}
        <div className="flex-1 flex flex-col bg-white">
          {activeTicket ? (
            <>
              {/* Header */}
              <div className="p-6 border-b border-stone-200 bg-white flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold text-stone-900 mb-1">{activeTicket.subject}</h2>
                  <p className="text-sm text-stone-500">From: <span className="font-medium text-stone-900">{activeTicket.customer}</span> • {activeTicket.id}</p>
                </div>
                <div className="flex gap-2">
                  <select 
                    className="input py-1.5 text-sm w-auto font-medium"
                    value={activeTicket.status}
                    onChange={(e) => handleStatusChange(activeTicket.id, e.target.value as Ticket['status'])}
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              </div>

              {/* Message thread mock */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center font-bold text-stone-600 flex-shrink-0">
                    {activeTicket.customer.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="bg-stone-50 border border-stone-200 rounded-2xl rounded-tl-sm p-4">
                      <p className="text-sm text-stone-900 leading-relaxed">
                        Hello support team, <br/><br/>
                        I am having issues with this request. Please can you look into it as soon as possible.
                        <br/><br/>
                        Thank you.
                      </p>
                    </div>
                    <p className="text-xs text-stone-400 mt-1 ml-1">{new Date(activeTicket.date).toLocaleDateString()} at 09:42 AM</p>
                  </div>
                </div>
              </div>

              {/* Reply Box */}
              <div className="p-4 border-t border-stone-200 bg-stone-50">
                <form onSubmit={handleReply}>
                  <textarea 
                    className="input min-h-[100px] mb-3 resize-none" 
                    placeholder="Type your reply to the customer..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                  ></textarea>
                  <div className="flex justify-between items-center">
                    <button type="button" className="btn btn-ghost text-sm">
                      📎 Attach File
                    </button>
                    <button type="submit" disabled={!replyText.trim()} className="btn btn-primary">
                      Send Reply
                    </button>
                  </div>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-stone-400">
              <div className="text-6xl mb-4">🎧</div>
              <p>Select a ticket to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
