"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginClientPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    if (
      email === "client@digiclip.com" &&
      password === "1234"
    ) {

      router.push("/client");

    } else {

      alert("Identifiants incorrects");

    }
  };

  return (
    <main className="min-h-screen bg-black flex items-center justify-center">

      <div className="bg-white p-10 rounded-3xl w-full max-w-md">

        <h1 className="text-4xl font-bold mb-2 text-black">
          Connexion Client
        </h1>

        <p className="text-gray-500 mb-8">
          Connectez-vous à DIGICLIP
        </p>

        <div className="space-y-4">

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 rounded-xl border text-black"
          />

          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 rounded-xl border text-black"
          />

          <button
            onClick={handleLogin}
            className="w-full bg-green-600 hover:bg-green-700 text-white p-4 rounded-xl font-bold"
          >
            Connexion
          </button>

        </div>

      </div>

    </main>
  );
}