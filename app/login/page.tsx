"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (
      email === "admin@digiclip.com" &&
      password === "1234"
    ) {
      router.push("/admin");
    } else {
      alert("Email ou mot de passe incorrect");
    }
  };

  return (
    <main className="min-h-screen bg-black flex items-center justify-center text-white">
      <div className="bg-gray-900 p-10 rounded-3xl shadow-xl w-full max-w-md">
        <h1 className="text-4xl font-bold mb-2">
          DIGICLIP
        </h1>

        <p className="text-gray-400 mb-8">
          Connexion à votre espace
        </p>

        <div className="space-y-5">

          <div>
            <label className="block mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="admin@digiclip.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 rounded-xl text-black"
            />
          </div>

          <div>
            <label className="block mb-2">
              Mot de passe
            </label>

            <input
              type="password"
              placeholder="1234"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 rounded-xl text-black"
            />
          </div>

          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 p-4 rounded-xl font-bold"
          >
            Se connecter
          </button>

        </div>
      </div>
    </main>
  );
}