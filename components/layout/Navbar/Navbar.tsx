"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

export default function Navbar() {
  const { user, isAuthenticated, logout, isLoading } = useAuth();

  return (
    <header className="border-b bg-white">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          MzansiMarketplace
        </Link>

        <nav className="flex items-center gap-4">
          <Link href="/businesses" className="text-sm font-medium">
            Businesses
          </Link>

          {!isLoading && !isAuthenticated && (
            <>
              <Link href="/login" className="text-sm font-medium">
                Login
              </Link>
              <Link
                href="/register"
                className="bg-black text-white px-4 py-2 rounded text-sm font-medium"
              >
                Register
              </Link>
            </>
          )}

          {!isLoading && isAuthenticated && (
            <>
              {user?.role === "BusinessOwner" && (
                <Link href="/dashboard" className="text-sm font-medium">
                  Dashboard
                </Link>
              )}

              {user?.role === "User" && (
                <Link href="/account" className="text-sm font-medium">
                  Account
                </Link>
              )}

              {user?.role === "Admin" && (
                <Link href="/admin" className="text-sm font-medium">
                  Admin
                </Link>
              )}

              <span className="text-sm text-gray-600">{user?.username}</span>

              <button
                onClick={logout}
                className="bg-red-600 text-white px-4 py-2 rounded text-sm font-medium"
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}