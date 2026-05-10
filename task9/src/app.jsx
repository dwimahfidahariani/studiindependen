import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Books from "./pages/Books";
import BookDetail from "./pages/BookDetail";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-[#F4EEFF] via-[#DCD6F7] to-[#A6B1E1] p-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white/80 backdrop-blur-md shadow-xl rounded-3xl p-8 border border-white/40">
            <h1 className="text-5xl font-extrabold text-center bg-gradient-to-r from-[#424874] to-[#A6B1E1] bg-clip-text text-transparent mb-8">
              BookStore App
            </h1>

            <nav className="flex justify-center gap-4 flex-wrap mb-10">
              <Link
                className="px-5 py-2 rounded-full bg-[#424874] text-white font-semibold hover:bg-[#A6B1E1] hover:text-[#424874] transition shadow-md"
                to="/"
              >
                Home
              </Link>

              <Link
                className="px-5 py-2 rounded-full bg-[#A6B1E1] text-white font-semibold hover:bg-[#DCD6F7] hover:text-[#424874] transition shadow-md"
                to="/about"
              >
                About
              </Link>

              <Link
                className="px-5 py-2 rounded-full bg-[#DCD6F7] text-[#424874] font-semibold hover:bg-[#F4EEFF] transition shadow-md"
                to="/contact"
              >
                Contact
              </Link>

              <Link
                className="px-5 py-2 rounded-full bg-[#A6B1E1] text-white font-semibold hover:bg-[#424874] transition shadow-md"
                to="/books"
              >
                Books
              </Link>
            </nav>

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/books" element={<Books />} />
              <Route path="/books/:id" element={<BookDetail />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;