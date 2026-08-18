"use client";

import React, { useEffect, useRef, useState } from "react";

interface GoogleAddressInputProps {
  id?: string;
  value: string;
  onChange: (address: string, details?: { city?: string; province?: string; postalCode?: string; country?: string }) => void;
  placeholder?: string;
  required?: boolean;
  className?: string;
}

export default function GoogleAddressInput({
  id = "address-input",
  value,
  onChange,
  placeholder = "Enter street address...",
  required = false,
  className = "input",
}: GoogleAddressInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [googleLoaded, setGoogleLoaded] = useState(false);

  useEffect(() => {
    // Check if Google maps is already loaded
    if (typeof window !== "undefined" && (window as any).google?.maps?.places) {
      setGoogleLoaded(true);
      return;
    }

    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey) return;

    // Load script dynamically
    const existingScript = document.getElementById("google-maps-script");
    if (!existingScript) {
      const script = document.createElement("script");
      script.id = "google-maps-script";
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
      script.async = true;
      script.onload = () => setGoogleLoaded(true);
      document.body.appendChild(script);
    } else {
      existingScript.addEventListener("load", () => setGoogleLoaded(true));
    }
  }, []);

  useEffect(() => {
    if (!googleLoaded || !inputRef.current) return;

    try {
      const autocomplete = new (window as any).google.maps.places.Autocomplete(inputRef.current, {
        types: ["address"],
        componentRestrictions: { country: "za" }, // Restrict to South Africa
      });

      autocomplete.addListener("place_changed", () => {
        const place = autocomplete.getPlace();
        if (!place || !place.address_components) return;

        let city = "";
        let province = "";
        let postalCode = "";
        let country = "";

        place.address_components.forEach((comp: any) => {
          const types = comp.types;
          if (types.includes("locality") || types.includes("sublocality")) {
            city = comp.long_name;
          }
          if (types.includes("administrative_area_level_1")) {
            province = comp.long_name;
          }
          if (types.includes("postal_code")) {
            postalCode = comp.long_name;
          }
          if (types.includes("country")) {
            country = comp.long_name;
          }
        });

        const formattedAddress = place.formatted_address || inputRef.current?.value || "";
        onChange(formattedAddress, { city, province, postalCode, country });
      });
    } catch (err) {
      console.warn("Google Places Autocomplete failed to initialize:", err);
    }
  }, [googleLoaded, onChange]);

  return (
    <input
      id={id}
      ref={inputRef}
      type="text"
      className={className}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
    />
  );
}
