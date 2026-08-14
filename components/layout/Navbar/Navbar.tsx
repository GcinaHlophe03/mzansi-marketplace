"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContext, useState, useEffect, useRef } from "react";
import { AuthContext } from "@/context/AuthContext";
import { getNotifications, markAllAsRead } from "@/services/notificationService";

type Notification = { id: string; title: string; message: string; type: string; isRead: boolean; createdAt: string; linkUrl?: string };

export default function Navbar() {
  const auth = useContext(AuthContext);
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const notifRef = useRef<HTMLDivElement>(null);

  const user = auth?.user;
  const isAdmin = user?.role === "Admin";
  const isBusinessOwner = user?.role === "BusinessOwner";

  useEffect(() => {
    if (!user?.token) return;
    getNotifications(user.token)
      .then((data: any) => setNotifications(Array.isArray(data) ? data : data?.data || []))
      .catch(() => setNotifications([]));
  }, [user]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  async function handleMarkAllRead() {
    if (!user?.token) return;
    await markAllAsRead(user.token).catch(() => {});
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  }

  function handleLogout() {
    auth?.logout();
    router.push("/");
  }

  const initials = user?.username ? user.username.slice(0, 2).toUpperCase() : "?";
  const unreadCount = notifications.filter(n => !n.isRead).length;
  const notifIcons: Record<string, string> = { order_update: "📦", booking: "📅", review: "⭐", verification: "✅", message: "💬" };

  const linkStyle = { padding: "0.5rem 0.75rem", color: "var(--stone-700)", textDecoration: "none", fontWeight: 500, fontSize: "0.9rem", borderRadius: "0.5rem", transition: "all 0.2s" };
  const menuLinkStyle = { display: "block" as const, padding: "0.5rem 0.75rem", color: "var(--stone-700)", textDecoration: "none", fontSize: "0.875rem", borderRadius: "0.375rem" };

  return (
    <nav className="navbar">
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px", padding: "0 1.5rem", maxWidth: "1200px", margin: "0 auto" }}>
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}>
          <span style={{ fontSize: "1.5rem" }}>🌿</span>
          <span style={{ fontWeight: 800, fontSize: "1.1rem", color: "var(--green-900)", letterSpacing: "-0.02em" }}>
            Mzansi<span style={{ color: "var(--green-600)" }}>Marketplace</span>
          </span>
        </Link>

        {/* Nav Links */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }} className="nav-links">
          <Link href="/businesses" style={linkStyle}>Businesses</Link>
          <Link href="/categories" style={linkStyle}>Categories</Link>
          <Link href="/featured" style={linkStyle}>⭐ Featured</Link>
          {isAdmin && <Link href="/admin" style={{ ...linkStyle, color: "var(--green-800)", fontWeight: 600, background: "var(--green-100)" }}>Admin Panel</Link>}
          {isBusinessOwner && <Link href="/dashboard" style={{ ...linkStyle, color: "var(--green-800)", fontWeight: 600, background: "var(--green-100)" }}>My Dashboard</Link>}
        </div>

        {/* Auth Section */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          {user ? (
            <>
              {/* Notification Bell */}
              <div ref={notifRef} style={{ position: "relative" }}>
                <button
                  onClick={() => setNotifOpen(!notifOpen)}
                  style={{ position: "relative", background: "none", border: "1px solid var(--border)", borderRadius: "0.5rem", width: "38px", height: "38px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: "1.1rem" }}
                  aria-label="Notifications"
                >
                  🔔
                  {unreadCount > 0 && (
                    <span style={{ position: "absolute", top: "-4px", right: "-4px", background: "#dc2626", color: "#fff", fontSize: "0.65rem", fontWeight: 700, borderRadius: "9999px", minWidth: "16px", height: "16px", display: "flex", alignItems: "center", justifyContent: "center", padding: "0 3px" }}>
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </button>

                {notifOpen && (
                  <div style={{ position: "absolute", right: 0, top: "calc(100% + 0.5rem)", background: "#ffffff", border: "1px solid var(--border)", borderRadius: "0.75rem", width: "320px", maxHeight: "400px", overflowY: "auto", boxShadow: "0 12px 40px rgba(0,0,0,0.12)", zIndex: 300 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.875rem 1rem", borderBottom: "1px solid var(--border)" }}>
                      <span style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--stone-900)" }}>Notifications</span>
                      {unreadCount > 0 && (
                        <button onClick={handleMarkAllRead} style={{ fontSize: "0.75rem", color: "var(--green-700)", fontWeight: 600, background: "none", border: "none", cursor: "pointer" }}>
                          Mark all read
                        </button>
                      )}
                    </div>
                    {notifications.length === 0 ? (
                      <div style={{ padding: "2rem 1rem", textAlign: "center", color: "var(--muted)", fontSize: "0.85rem" }}>
                        <p style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>🔕</p>No notifications yet
                      </div>
                    ) : (
                      notifications.slice(0, 10).map(n => (
                        <div key={n.id} style={{ padding: "0.75rem 1rem", borderBottom: "1px solid var(--border)", background: n.isRead ? "transparent" : "var(--green-50)" }}>
                          <div style={{ display: "flex", gap: "0.625rem", alignItems: "flex-start" }}>
                            <span style={{ fontSize: "1.1rem", marginTop: "1px" }}>{notifIcons[n.type] || "📬"}</span>
                            <div style={{ flex: 1 }}>
                              <p style={{ fontWeight: 600, fontSize: "0.8rem", color: "var(--stone-900)", marginBottom: "2px" }}>{n.title}</p>
                              <p style={{ fontSize: "0.75rem", color: "var(--muted)", lineHeight: 1.4 }}>{n.message}</p>
                              <p style={{ fontSize: "0.7rem", color: "var(--muted)", marginTop: "4px" }}>{new Date(n.createdAt).toLocaleDateString("en-ZA", { dateStyle: "medium" })}</p>
                            </div>
                            {!n.isRead && <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--green-600)", marginTop: "6px", flexShrink: 0 }} />}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* User Dropdown */}
              <div style={{ position: "relative" }}>
                <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "flex", alignItems: "center", gap: "0.5rem", background: "none", border: "none", cursor: "pointer", padding: "0.25rem" }}>
                  <div className="avatar">{initials}</div>
                  <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--stone-700)" }}>{user.username}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--muted)" }}><path d="M6 9l6 6 6-6" /></svg>
                </button>

                {menuOpen && (
                  <div style={{ position: "absolute", right: 0, top: "calc(100% + 0.5rem)", background: "#ffffff", border: "1px solid var(--border)", borderRadius: "0.75rem", padding: "0.5rem", minWidth: "180px", boxShadow: "0 8px 24px rgba(0,0,0,0.1)", zIndex: 200 }}>
                    <div style={{ padding: "0.5rem 0.75rem", fontSize: "0.8rem", color: "var(--muted)", borderBottom: "1px solid var(--border)", marginBottom: "0.25rem" }}>{user.email}</div>
                    <Link href="/account" onClick={() => setMenuOpen(false)} style={menuLinkStyle}>My Account</Link>
                    {user.role === "User" && (
                      <>
                        <Link href="/orders" onClick={() => setMenuOpen(false)} style={menuLinkStyle}>My Orders</Link>
                        <Link href="/favorites" onClick={() => setMenuOpen(false)} style={menuLinkStyle}>Favourites</Link>
                        <Link href="/bookings" onClick={() => setMenuOpen(false)} style={menuLinkStyle}>My Bookings</Link>
                      </>
                    )}
                    {isBusinessOwner && <Link href="/dashboard" onClick={() => setMenuOpen(false)} style={menuLinkStyle}>My Dashboard</Link>}
                    {isAdmin && <Link href="/admin" onClick={() => setMenuOpen(false)} style={menuLinkStyle}>Admin Panel</Link>}
                    <button onClick={() => { setMenuOpen(false); handleLogout(); }} style={{ display: "block", width: "100%", textAlign: "left", padding: "0.5rem 0.75rem", color: "#dc2626", fontSize: "0.875rem", background: "none", border: "none", cursor: "pointer", borderRadius: "0.375rem" }}>
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">Sign In</Link>
              <Link href="/register" className="btn btn-primary btn-sm">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}