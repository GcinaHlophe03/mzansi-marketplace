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
    address: "",
    city: "",
    province: "",
    phoneNumber: "",
    email: "",
    websiteUrl: "",
    instagramUrl: "",
    facebookUrl: "",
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
      setForm({
        name: "",
        description: "",
        address: "",
        city: "",
        province: "",
        phoneNumber: "",
        email: "",
        websiteUrl: "",
        instagramUrl: "",
        facebookUrl: ""
      });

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
      <div>
        <label className="block mb-2 font-medium">Business Address</label>
        <input
          type="text"
          className="w-full border rounded p-3"
          value={form.address}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, address: e.target.value }))
          }
          placeholder="Enter business address"
        />
      </div>
      <div>
        <label className="block mb-2 font-medium">City</label>
        <input
          type="text"
          className="w-full border rounded p-3"
          value={form.city}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, city: e.target.value }))
          }
          placeholder="Enter city"
        />
      </div>
      <div>
        <label className="block mb-2 font-medium">Province</label>
        <input
          type="text"
          className="w-full border rounded p-3"
          value={form.province}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, province: e.target.value }))
          }
          placeholder="Enter province"
        />
      </div>
      <div>
        <label className="block mb-2 font-medium">Phone Number</label>
        <input
          type="text"
          className="w-full border rounded p-3"
          value={form.phoneNumber}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, phoneNumber: e.target.value }))
          }
          placeholder="Enter phone number"
        />
      </div>
      <div>
        <label className="block mb-2 font-medium">Business Email</label>
        <input
          type="text"
          className="w-full border rounded p-3"
          value={form.email}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, email: e.target.value }))
          }
          placeholder="Enter business email"
        />
      </div>
      <div>
        <label className="block mb-2 font-medium">Business Website URL</label>
        <input
          type="text"
          className="w-full border rounded p-3"
          value={form.websiteUrl}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, websiteUrl: e.target.value }))
          }
          placeholder="Enter business website URL (Optional)"
        />
      </div>
      <div>
        <label className="block mb-2 font-medium">Instagram URL</label>
        <input
          type="text"
          className="w-full border rounded p-3"
          value={form.instagramUrl}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, instagramUrl: e.target.value }))
          }
          placeholder="Enter Instagram URL (Optional)"
        />
      </div>
      <div>
        <label className="block mb-2 font-medium">Facebook URL</label>
        <input
          type="text"
          className="w-full border rounded p-3"
          value={form.facebookUrl}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, facebookUrl: e.target.value }))
          }
          placeholder="Enter Facebook URL (Optional)"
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