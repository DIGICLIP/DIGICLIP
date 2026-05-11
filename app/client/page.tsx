"use client";

export default function ClientPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-5xl font-bold text-black">
            Espace Client DIGICLIP
          </h1>

          <p className="text-gray-600 mt-2">
            Gérez vos écrans, vos médias et vos playlists.
          </p>
        </div>

        <a
          href="/login-client"
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-bold"
        >
          Déconnexion
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <a
          href="/admin/media"
          className="bg-gradient-to-r from-purple-600 to-blue-500 rounded-3xl p-10 text-white shadow-xl hover:scale-105 transition"
        >
          <h2 className="text-4xl font-bold mb-3">
            Mes Médias
          </h2>

          <p className="text-lg opacity-90">
            Ajouter vos images et vidéos
          </p>
        </a>

        <a
          href="/client/ecrans"
          className="bg-gradient-to-r from-green-500 to-green-700 rounded-3xl p-10 text-white shadow-xl hover:scale-105 transition"
        >
          <h2 className="text-4xl font-bold mb-3">
            Mes Écrans
          </h2>

          <p className="text-lg opacity-90">
            Voir vos écrans connectés
          </p>
        </a>
      </div>
    </main>
  );
}