"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import { AuthContext } from "@/context/AuthContext";

export default function Navbar() {
  const auth = useContext(AuthContext);
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const user = auth?.user;
  const isAdmin = user?.role === "Admin";
  const isBusinessOwner = user?.role === "BusinessOwner";

  function handleLogout() {
    auth?.logout();
    router.push("/");
  }

  const initials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : "?";

  return (
    <nav className="navbar">
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "64px",
          padding: "0 1.5rem",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            textDecoration: "none",
          }}
        >
          <span style={{ fontSize: "1.5rem" }}>🌿</span>
          <span
            style={{
              fontWeight: 800,
              fontSize: "1.1rem",
              color: "var(--green-900)",
              letterSpacing: "-0.02em",
            }}
          >
            Mzansi
            <span style={{ color: "var(--green-600)" }}>Marketplace</span>
          </span>
        </Link>

        {/* Nav Links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.25rem",
          }}
          className="nav-links"
        >
          <Link
            href="/businesses"
            style={{
              padding: "0.5rem 0.75rem",
              color: "var(--stone-700)",
              textDecoration: "none",
              fontWeight: 500,
              fontSize: "0.9rem",
              borderRadius: "0.5rem",
              transition: "all 0.2s",
            }}
          >
            Businesses
          </Link>
          <Link
            href="/categories"
            style={{
              padding: "0.5rem 0.75rem",
              color: "var(--stone-700)",
              textDecoration: "none",
              fontWeight: 500,
              fontSize: "0.9rem",
              borderRadius: "0.5rem",
              transition: "all 0.2s",
            }}
          >
            Categories
          </Link>

          {isAdmin && (
            <Link
              href="/admin"
              style={{
                padding: "0.5rem 0.75rem",
                color: "var(--green-800)",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.9rem",
                borderRadius: "0.5rem",
                background: "var(--green-100)",
              }}
            >
              Admin Panel
            </Link>
          )}

          {isBusinessOwner && (
            <Link
              href="/dashboard"
              style={{
                padding: "0.5rem 0.75rem",
                color: "var(--green-800)",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.9rem",
                borderRadius: "0.5rem",
                background: "var(--green-100)",
              }}
            >
              My Dashboard
            </Link>
          )}
        </div>

        {/* Auth Section */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          {user ? (
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "0.25rem",
                }}
              >
                <div className="avatar">{initials}</div>
                <span
                  style={{
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "var(--stone-700)",
                  }}
                >
                  {user.username}
                </span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  style={{ color: "var(--muted)" }}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {menuOpen && (
                <div
                  style={{
                    position: "absolute",
                    right: 0,
                    top: "calc(100% + 0.5rem)",
                    background: "#ffffff",
                    border: "1px solid var(--border)",
                    borderRadius: "0.75rem",
                    padding: "0.5rem",
                    minWidth: "180px",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
                    zIndex: 200,
                  }}
                >
                  <div
                    style={{
                      padding: "0.5rem 0.75rem",
                      fontSize: "0.8rem",
                      color: "var(--muted)",
                      borderBottom: "1px solid var(--border)",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {user.email}
                  </div>

                  {isBusinessOwner && (
                    <Link
                      href="/dashboard"
                      onClick={() => setMenuOpen(false)}
                      style={{
                        display: "block",
                        padding: "0.5rem 0.75rem",
                        color: "var(--stone-700)",
                        textDecoration: "none",
                        fontSize: "0.875rem",
                        borderRadius: "0.375rem",
                      }}
                    >
                      My Dashboard
                    </Link>
                  )}

                  {isAdmin && (
                    <Link
                      href="/admin"
                      onClick={() => setMenuOpen(false)}
                      style={{
                        display: "block",
                        padding: "0.5rem 0.75rem",
                        color: "var(--stone-700)",
                        textDecoration: "none",
                        fontSize: "0.875rem",
                        borderRadius: "0.375rem",
                      }}
                    >
                      Admin Panel
                    </Link>
                  )}

                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      handleLogout();
                    }}
                    style={{
                      display: "block",
                      width: "100%",
                      textAlign: "left",
                      padding: "0.5rem 0.75rem",
                      color: "#dc2626",
                      fontSize: "0.875rem",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      borderRadius: "0.375rem",
                    }}
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">
                Sign In
              </Link>
              <Link href="/register" className="btn btn-primary btn-sm">
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}