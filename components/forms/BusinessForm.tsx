"use client";

import { useState } from "react";
import { createBusiness, type BusinessResponseDto } from "@/services/businessService";

type BusinessFormProps = {
  onSuccess?: (business: BusinessResponseDto) => void;
};

export default function BusinessForm({ onSuccess }: BusinessFormProps) {
  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const result = await createBusiness(form);
      setSuccessMessage("Business created successfully.");
      setForm({ name: "", description: "" });

      onSuccess?.(result);
    } catch {
      setError("Failed to create business.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
      <div>
        <label className="block mb-2 font-medium">Business Name</label>
        <input
          type="text"
          className="w-full border rounded p-3"
          value={form.name}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, name: e.target.value }))
          }
          placeholder="Enter business name"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">Description</label>
        <textarea
          className="w-full border rounded p-3 min-h-32"
          value={form.description}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, description: e.target.value }))
          }
          placeholder="Describe the business"
        />
      </div>

      {error && <p className="text-red-600">{error}</p>}
      {successMessage && <p className="text-green-600">{successMessage}</p>}

      <button
        type="submit"
        disabled={loading}
        className="bg-black text-white px-5 py-3 rounded"
      >
        {loading ? "Creating..." : "Create Business"}
      </button>
    </form>
  );
}