export default function Home() {
  return (
    <div className="bg-gradient-to-r from-[#424874] to-[#A6B1E1] text-white p-10 rounded-3xl shadow-xl text-center">
      <h2 className="text-4xl font-extrabold mb-5">
        Welcome to BookStore
      </h2>

      <p className="text-lg mb-3">
        Temukan berbagai buku inspiratif dan terbaik untuk menemani harimu.
      </p>

      <p className="text-lg opacity-90">
        Mulai dari self improvement, finance, hingga psychology.
      </p>

      <div className="mt-8 grid md:grid-cols-3 gap-4">
        <div className="bg-white/20 backdrop-blur-md p-5 rounded-2xl">
          <h3 className="font-bold text-xl mb-2">100+ Books</h3>
          <p>Koleksi buku populer dan terbaru.</p>
        </div>

        <div className="bg-white/20 backdrop-blur-md p-5 rounded-2xl">
          <h3 className="font-bold text-xl mb-2">Best Seller</h3>
          <p>Buku favorit pembaca setiap bulan.</p>
        </div>

        <div className="bg-white/20 backdrop-blur-md p-5 rounded-2xl">
          <h3 className="font-bold text-xl mb-2">Easy Access</h3>
          <p>Akses cepat dengan React Router.</p>
        </div>
      </div>
    </div>
  );
}