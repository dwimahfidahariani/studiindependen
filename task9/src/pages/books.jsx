import { useState } from "react";
import { Link } from "react-router-dom";

export default function Books() {
  const [books] = useState([
    {
      id: 1,
      title: "Dear J",
      author: "Shin Ha-eun",
      category: "Romance",
    },
    {
      id: 2,
      title: "Tulisan Sastra",
      author: "Boy Candra",
      category: "Sastra",
    },
    {
      id: 3,
      title: "Laut Bercerita",
      author: "Leila S. Chudori",
      category: "Historical",
    },
    {
      id: 4,
      title: "Bumi",
      author: "Tere Liye",
      category: "Fantasy",
    },
    {
      id: 5,
      title: "Hujan",
      author: "Tere Liye",
      category: "Sci-Fi",
    },
    {
      id: 6,
      title: "Dikta dan Hukum",
      author: "Dhia’an Farah",
      category: "Romance",
    },
    {
      id: 7,
      title: "Mariposa",
      author: "Luluk HF",
      category: "Teen Fiction",
    },
    {
      id: 8,
      title: "Dilan 1990",
      author: "Pidi Baiq",
      category: "Teen Romance",
    },
    {
      id: 9,
      title: "Aroma Karsa",
      author: "Dee Lestari",
      category: "Fantasy",
    },
    {
      id: 10,
      title: "Perahu Kertas",
      author: "Dee Lestari",
      category: "Romance",
    },
  ]);

  return (
    <div>
      <h2 className="text-4xl font-bold text-[#424874] mb-8 text-center">
        Books Collection
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition overflow-hidden border border-[#DCD6F7]"
          >
            <div className="h-40 bg-gradient-to-r from-[#424874] to-[#A6B1E1] flex items-center justify-center text-white text-5xl">
            </div>

            <div className="p-6">
              <span className="inline-block bg-[#F4EEFF] text-[#424874] text-sm px-3 py-1 rounded-full mb-3">
                {book.category}
              </span>

              <h3 className="text-2xl font-bold text-[#424874] mb-2">
                {book.title}
              </h3>

              <p className="text-[#424874]/80 mb-5">
                Author: {book.author}
              </p>

              <Link
                to={`/books/${book.id}`}
                className="block text-center bg-gradient-to-r from-[#424874] to-[#A6B1E1] text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
              >
                Lihat Detail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}