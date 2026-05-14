"use client";

import { useEffect, useState } from "react";
import { createProduct } from "@/services/productservice";
import { getCategories, type CategoryResponseDto } from "@/services/categoryService";
import type { BusinessResponseDto } from "@/services/businessService";

type ProductFormProps = {
  businesses: BusinessResponseDto[];
};

export default function ProductForm({ businesses }: ProductFormProps) {
  const [categories, setCategories] = useState<CategoryResponseDto[]>([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    businessId: "",
    categoryId: "",
  });

  const [loading, setLoading] = useState(false);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    async function loadCategories() {
      try {
        const categoriesData = await getCategories();
        setCategories(categoriesData);
      } catch {
        setError("Failed to load categories.");
      } finally {
        setLoadingCategories(false);
      }
    }

    loadCategories();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    if (!form.businessId) {
      setError("Please select a business.");
      return;
    }

    if (!form.categoryId) {
      setError("Please select a category.");
      return;
    }

    setLoading(true);

    try {
      await createProduct({
        name: form.name,
        description: form.description,
        price: Number(form.price),
        businessId: form.businessId,
        categoryId: form.categoryId,
      });

      setSuccessMessage("Product created successfully.");
      setForm({
        name: "",
        description: "",
        price: "",
        businessId: "",
        categoryId: "",
      });
    } catch {
      setError("Failed to create product.");
    } finally {
      setLoading(false);
    }
  }

  if (loadingCategories) return <p>Loading form data...</p>;

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
      <div>
        <label className="block mb-2 font-medium">Product Name</label>
        <input
          type="text"
          className="w-full border rounded p-3"
          value={form.name}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, name: e.target.value }))
          }
          placeholder="Enter product or service name"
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
          placeholder="Describe the product or service"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">Price</label>
        <input
          type="number"
          step="0.01"
          className="w-full border rounded p-3"
          value={form.price}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, price: e.target.value }))
          }
          placeholder="Enter price"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">Business</label>
        <select
          className="w-full border rounded p-3"
          value={form.businessId}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, businessId: e.target.value }))
          }
        >
          <option value="">Select a business</option>
          {businesses.map((business) => (
            <option key={business.id} value={business.id}>
              {business.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block mb-2 font-medium">Category</label>
        <select
          className="w-full border rounded p-3"
          value={form.categoryId}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, categoryId: e.target.value }))
          }
        >
          <option value="">Select a category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="text-red-600">{error}</p>}
      {successMessage && <p className="text-green-600">{successMessage}</p>}

      <button
        type="submit"
        disabled={loading}
        className="bg-black text-white px-5 py-3 rounded"
      >
        {loading ? "Creating..." : "Create Product"}
      </button>
    </form>
  );
}