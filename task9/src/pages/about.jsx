export default function About() {
  return (
    <div className="bg-white shadow-xl rounded-3xl p-8 border border-[#DCD6F7]">
      <h2 className="text-4xl font-bold text-[#424874] mb-6">
        About BookStore App
      </h2>

      <p className="text-lg text-gray-700 leading-relaxed mb-5">
        BookStore App merupakan aplikasi katalog buku online sederhana yang
        dibuat menggunakan React. Aplikasi ini membantu pengguna untuk melihat
        daftar buku populer lengkap dengan informasi detail setiap buku.
      </p>

      <p className="text-lg text-gray-700 leading-relaxed mb-8">
        Melalui aplikasi ini, pengguna dapat menjelajahi berbagai kategori
        buku, melihat penulis buku, serta membuka halaman detail buku dengan
        tampilan yang modern dan nyaman digunakan.
      </p>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="bg-[#F4EEFF] p-5 rounded-2xl">
          <h3 className="text-xl font-bold text-[#424874] mb-2">
            Koleksi Buku
          </h3>

          <p className="text-gray-700">
            Menampilkan berbagai daftar buku populer dari berbagai genre.
          </p>
        </div>

        <div className="bg-[#DCD6F7] p-5 rounded-2xl">
          <h3 className="text-xl font-bold text-[#424874] mb-2">
            Detail Buku
          </h3>

          <p className="text-gray-700">
            Pengguna dapat melihat detail buku berdasarkan ID secara dinamis.
          </p>
        </div>
      </div>
    </div>
  );
}