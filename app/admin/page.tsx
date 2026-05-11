export default function AdminPage() {
  return (
    <main className="min-h-screen bg-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        DIGICLIP
      </h1>

      <div className="grid grid-cols-2 gap-6">

        <a
          href="/admin/media"
          className="bg-blue-600 text-white p-10 rounded-3xl shadow-xl"
        >
          <h2 className="text-3xl font-bold mb-2">
            Commerces
          </h2>

          <p>
            Restaurants, boutiques, hôtels, salons...
          </p>
        </a>

        <a
          href="/admin/player"
          className="bg-green-600 text-white p-10 rounded-3xl shadow-xl"
        >
          <h2 className="text-3xl font-bold mb-2">
            Écrans
          </h2>

          <p>
            Gérer les écrans connectés
          </p>
        </a>

        <a
          href="/admin/media"
          className="bg-purple-600 text-white p-10 rounded-3xl shadow-xl"
        >
          <h2 className="text-3xl font-bold mb-2">
            Médias
          </h2>

          <p>
            Images, vidéos et promotions
          </p>
        </a>

        <a
          href="/admin/playlists"
          className="bg-red-600 text-white p-10 rounded-3xl shadow-xl"
        >
          <h2 className="text-3xl font-bold mb-2">
            Playlists
          </h2>

          <p>
            Programmer les contenus
          </p>
        </a>

      </div>

    </main>
  );
}