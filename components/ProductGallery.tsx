"use client";

import { useState } from "react";

export default function ProductGallery({
  images,
  alt,
}: {
  images: { url: string; alt?: string | null }[];
  alt: string;
}) {
  const [active, setActive] = useState(0);
  const list = images.length > 0 ? images : [{ url: "/images/placeholder.svg", alt }];

  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row">
      {/* thumbnails */}
      {list.length > 1 && (
        <div className="flex gap-3 md:flex-col">
          {list.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              className={`overflow-hidden border-2 ${i === active ? "border-burgundy" : "border-transparent hover:border-burgundy"}`}
              aria-label={`Image ${i + 1}`}
            >
              <img src={img.url} alt={img.alt ?? alt} className="h-20 w-16 object-cover" />
            </button>
          ))}
        </div>
      )}
      {/* main image */}
      <div className="flex-1 overflow-hidden bg-beige">
        <img
          src={list[active].url}
          alt={list[active].alt ?? alt}
          className="aspect-[4/5] w-full object-cover"
        />
      </div>
    </div>
  );
}
