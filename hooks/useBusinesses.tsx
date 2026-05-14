"use client";

import { useEffect, useState } from "react";
import { getBusinesses, type BusinessResponseDto } from "@/services/businessService";

export function useBusinesses() {
  const [businesses, setBusinesses] = useState<BusinessResponseDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadBusinesses() {
      try {
        const data = await getBusinesses();
        setBusinesses(data);
      } catch {
        setError("Failed to load businesses.");
      } finally {
        setLoading(false);
      }
    }

    loadBusinesses();
  }, []);

  return { businesses, loading, error };
}