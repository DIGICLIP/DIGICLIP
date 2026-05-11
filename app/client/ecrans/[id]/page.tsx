"use client";

import { useState } from "react";

export default function GestionEcranPage() {
  const playlists = [
    "Album1",
    "Promo Été",
    "Pharmacie",
    "Restaurant",
    "Boutique",
  ];

  const [playlist, setPlaylist] = useState("Album1");

  const sauvegarder = () => {
    alert("Playlist sauvegardée : " + playlist);
  };

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <a
        href="/client/ecrans"
        className="text-blue-600 font-bold"
      >
        ← Retour aux écrans
      </a>

      <h1 className="text-4xl font-bold mt-6 mb-2 text-black">
        Gérer l’écran
      </h1>

      <p className="text-gray-600 mb-10">
        Choisissez la playlist à diffuser sur cet écran.
      </p>

      <div className="bg-white p-8 rounded-3xl shadow max-w-xl">
        <label className="block text-xl font-bold mb-3 text-black">
          Playlist assignée
        </label>

        <select
          value={playlist}
          onChange={(e) => setPlaylist(e.target.value)}
          className="w-full border p-4 rounded-xl text-black mb-6"
        >
          {playlists.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <button
          onClick={sauvegarder}
          className="bg-green-600 text-white px-6 py-4 rounded-xl font-bold"
        >
          Sauvegarder
        </button>
      </div>
    </main>
  );
}