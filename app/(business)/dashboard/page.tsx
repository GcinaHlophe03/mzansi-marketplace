"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import BusinessForm from "@/components/forms/BusinessForm";
import ProductForm from "@/components/forms/ProductForm";
import {
  getBusinesses,
  type BusinessResponseDto,
} from "@/services/businessService";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  const [ownedBusinesses, setOwnedBusinesses] = useState<BusinessResponseDto[]>([]);
  const [loadingBusinesses, setLoadingBusinesses] = useState(true);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
      return;
    }

    if (!isLoading && user?.role !== "BusinessOwner" && user?.role !== "Admin") {
      router.push("/");
    }
  }, [isLoading, isAuthenticated, user, router]);

  useEffect(() => {
    async function loadBusinesses() {
      if (!user) return;

      try {
        const allBusinesses = await getBusinesses();

        const filtered =
          user.role === "Admin"
            ? allBusinesses
            : allBusinesses.filter((b) => b.ownerId === user.userId);

        setOwnedBusinesses(filtered);
      } finally {
        setLoadingBusinesses(false);
      }
    }

    if (user) {
      loadBusinesses();
    }
  }, [user]);

  if (isLoading || loadingBusinesses) return <p className="p-6">Loading...</p>;
  if (!isAuthenticated) return null;
  if (user?.role !== "BusinessOwner" && user?.role !== "Admin") return null;

  return (
    <main className="p-6 space-y-10">
      <div>
        <h1 className="text-2xl font-bold">Business Dashboard</h1>
        <p className="mt-2">Welcome, {user?.username}</p>
        <p>Role: {user?.role}</p>

        <button
          onClick={logout}
          className="mt-4 bg-red-600 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-4">Create Business</h2>
        <BusinessForm
          onSuccess={(newBusiness) =>
            setOwnedBusinesses((prev) => [...prev, newBusiness])
          }
        />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Create Product / Service</h2>
        <ProductForm businesses={ownedBusinesses} />
      </section>
    </main>
  );
}