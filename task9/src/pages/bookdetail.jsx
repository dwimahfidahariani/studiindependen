import { useParams } from "react-router-dom";

export default function BookDetail() {
  const { id } = useParams();

  const books = [
    {
      id: 1,
      title: "Dear J",
      author: "Shin Ha-eun",
      category: "Romance",
      description:
        "Novel romantis yang menceritakan kisah cinta dan persahabatan dengan alur emosional.",
    },
    {
      id: 2,
      title: "Tulisan Sastra",
      author: "Boy Candra",
      category: "Sastra",
      description:
        "Kumpulan tulisan tentang perasaan, kehilangan, dan perjalanan hidup.",
    },
    {
      id: 3,
      title: "Laut Bercerita",
      author: "Leila S. Chudori",
      category: "Historical",
      description:
        "Novel yang mengangkat kisah perjuangan dan tragedi masa lalu Indonesia.",
    },
    {
      id: 4,
      title: "Bumi",
      author: "Tere Liye",
      category: "Fantasy",
      description:
        "Petualangan Raib dan teman-temannya di dunia paralel penuh misteri.",
    },
    {
      id: 5,
      title: "Hujan",
      author: "Tere Liye",
      category: "Sci-Fi",
      description:
        "Cerita tentang kehilangan, cinta, dan masa depan bumi setelah bencana besar.",
    },
    {
      id: 6,
      title: "Dikta dan Hukum",
      author: "Dhia’an Farah",
      category: "Romance",
      description:
        "Kisah cinta remaja yang manis sekaligus menyentuh hati.",
    },
    {
      id: 7,
      title: "Mariposa",
      author: "Luluk HF",
      category: "Teen Fiction",
      description:
        "Cerita remaja tentang perjuangan cinta dan persahabatan di sekolah.",
    },
    {
      id: 8,
      title: "Dilan 1990",
      author: "Pidi Baiq",
      category: "Teen Romance",
      description:
        "Novel romantis remaja dengan kisah cinta Dilan dan Milea.",
    },
    {
      id: 9,
      title: "Aroma Karsa",
      author: "Dee Lestari",
      category: "Fantasy",
      description:
        "Petualangan unik tentang dunia aroma dan pencarian jati diri.",
    },
    {
      id: 10,
      title: "Perahu Kertas",
      author: "Dee Lestari",
      category: "Romance",
      description:
        "Cerita tentang mimpi, persahabatan, dan perjalanan cinta dua anak muda.",
    },
  ];

  const book = books.find((item) => item.id === parseInt(id));

  return (
    <div className="bg-white shadow-xl rounded-3xl overflow-hidden border border-[#DCD6F7]">
      <div className="h-52 bg-gradient-to-r from-[#424874] to-[#A6B1E1] flex items-center justify-center text-7xl text-white">
      </div>

      <div className="p-8">
        <h2 className="text-4xl font-bold text-[#424874] mb-4">
          {book.title}
        </h2>

        <p className="text-lg text-[#424874] mb-2">
          <span className="font-semibold">Author:</span> {book.author}
        </p>

        <p className="text-lg text-[#424874] mb-2">
          <span className="font-semibold">Category:</span> {book.category}
        </p>

        <p className="text-lg text-[#424874] mb-5">
          <span className="font-semibold">Book ID:</span> {book.id}
        </p>

        <p className="text-gray-700 leading-relaxed">
          {book.description}
        </p>
      </div>
    </div>
  );
}