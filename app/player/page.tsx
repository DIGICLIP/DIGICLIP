"use client";

import { useEffect, useState } from "react";

export default function PlayerPage() {
  const images = [
    "https://qdsrkzlnfxkczbmnoabj.supabase.co/storage/v1/object/public/media/album1/PHOTO%2010.jpeg",
    "https://qdsrkzlnfxkczbmnoabj.supabase.co/storage/v1/object/public/media/album1/PHOTO%203.jpeg",
    "https://qdsrkzlnfxkczbmnoabj.supabase.co/storage/v1/object/public/media/album1/PHOTO%204.jpeg",
    "https://qdsrkzlnfxkczbmnoabj.supabase.co/storage/v1/object/public/media/album1/PHOTO.jpeg",
    "https://qdsrkzlnfxkczbmnoabj.supabase.co/storage/v1/object/public/media/album1/PHOTO1.jpeg",
    "https://qdsrkzlnfxkczbmnoabj.supabase.co/storage/v1/object/public/media/album1/PHOTO2.jpeg",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="bg-black min-h-screen flex items-center justify-center">
      <img
        src={images[index]}
        alt=""
        className="w-screen h-screen object-contain"
      />
    </main>
  );
}