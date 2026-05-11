"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function MediaPage() {
  const [image, setImage] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setMessage("Upload en cours...");

    const fileName = `${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from("media")
      .upload(fileName, file);

    if (error) {
  alert("Erreur upload : " + error.message);
  setMessage("Erreur upload : " + error.message);
  return;
}

    const { data } = supabase.storage
      .from("media")
      .getPublicUrl(fileName);

    setImage(data.publicUrl);
    setMessage("Image envoyée dans Supabase ✅");
  };

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-10">
        Gestion des Médias
      </h1>

      <label className="bg-blue-600 px-6 py-4 rounded-2xl text-xl cursor-pointer inline-block mb-6">
        Ajouter une image
        <input
          type="file"
          accept="image/*"
          onChange={handleUpload}
          className="hidden"
        />
      </label>

      <p className="mb-6">{message}</p>

      {image && (
        <img
          src={image}
          alt="Image uploadée"
          className="rounded-3xl max-w-2xl"
        />
      )}
    </main>
  );
}