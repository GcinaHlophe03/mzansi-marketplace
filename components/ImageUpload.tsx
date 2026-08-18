"use client";

import React, { useState } from "react";

interface ImageUploadProps {
  label: string;
  value?: string | string[];
  multiple?: boolean;
  onChange: (value: string | string[]) => void;
  helperText?: string;
}

export default function ImageUpload({
  label,
  value,
  multiple = false,
  onChange,
  helperText = "Upload high-quality PNG, JPG, or WEBP images",
}: ImageUploadProps) {
  const [images, setImages] = useState<string[]>(
    Array.isArray(value) ? value : value ? [value] : []
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newImages: string[] = [...images];
    let loadedCount = 0;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          if (multiple) {
            newImages.push(event.target.result as string);
          } else {
            newImages[0] = event.target.result as string;
          }
        }
        loadedCount++;
        if (loadedCount === files.length) {
          setImages([...newImages]);
          onChange(multiple ? newImages : newImages[0] || "");
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
    onChange(multiple ? updated : updated[0] || "");
  };

  return (
    <div className="w-full">
      <label className="label">{label}</label>
      <div className="border-2 border-dashed border-stone-300 hover:border-green-600 transition-colors rounded-2xl p-4 bg-cream-50/50 text-center">
        <input
          type="file"
          accept="image/*"
          multiple={multiple}
          onChange={handleFileChange}
          className="hidden"
          id={`image-upload-${label.replace(/\s+/g, "-").toLowerCase()}`}
        />
        <label
          htmlFor={`image-upload-${label.replace(/\s+/g, "-").toLowerCase()}`}
          className="cursor-pointer flex flex-col items-center justify-center space-y-2 py-3"
        >
          <div className="w-12 h-12 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xl">
            📷
          </div>
          <div>
            <p className="text-sm font-semibold text-stone-800">
              Click to upload {multiple ? "images" : "an image"}
            </p>
            <p className="text-xs text-stone-500 mt-1">{helperText}</p>
          </div>
        </label>
      </div>

      {/* Image Preview Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mt-4">
          {images.map((imgUrl, index) => (
            <div
              key={index}
              className="relative group rounded-xl overflow-hidden border border-stone-200 aspect-video bg-stone-100"
            >
              <img
                src={imgUrl}
                alt={`Uploaded Preview ${index + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = "none";
                }}
              />
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-90 hover:opacity-100 transition-opacity shadow-md"
                title="Remove image"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
