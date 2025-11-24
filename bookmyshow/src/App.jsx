import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Filters from "./components/Filters";
import MovieList from "./components/MovieList";
import BookingModal from "./components/BookingModal";
import moviesData from "./data/movies";
import Toolbar from "./components/Toolbar";
import SeatGrid from "./components/SeatGrid";
import PreviewPanel from "./components/PreviewPanel";
import Footer from "./components/Footer";
import { loadLayout, saveLayout } from "./utils/utils/storage";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import "./styles/main.css";

export default function App() {
  const navigate = useNavigate();

  function handleBook(movie) {
    setSelectedMovie(movie);
    localStorage.setItem("headerTitle", movie.title);
    localStorage.setItem("headerImage", movie.image);

    navigate("/booking");
  }
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const filtered = moviesData.filter((m) => {
    if (genre !== "All" && m.genre !== genre) return false;
    if (!query) return true;
    return m.title.toLowerCase().includes(query.toLowerCase());
  });

  const [layout, setLayout] = useState(loadLayout());
  const [selectedSeatType, setSelectedSeatType] = useState("STD");
  const [highlightSeat, setHighlightSeat] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => saveLayout(layout), [layout]);
  useEffect(() => {
    if (highlightSeat) {
      const timer = setTimeout(() => setHighlightSeat(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [highlightSeat]);

  // useEffect(() => {
  //   const savedTitle = localStorage.getItem("headerTitle");
  //   if (savedTitle) {
  //     setSelectedMovie({ title: savedTitle });
  //   }
  // }, []);
  useEffect(() => {
    const savedTitle = localStorage.getItem("headerTitle");
    const savedImage = localStorage.getItem("headerImage");

    if (savedTitle || savedImage) {
      setSelectedMovie({
        title: savedTitle || "",
        image: savedImage || "",
      });
    }
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="app">
            <Header
              title={
                selectedMovie
                  ? selectedMovie.title
                  : "AdminEditor BookMyShow — Demo"
              }
              image={
                selectedMovie
                  ? selectedMovie.image
                  : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ0K9ZMCCspQkIk8IYuy0SIm-BHDtemrNYjw&s"
              }
            />

            <main className="container">
              <Filters
                query={query}
                onQuery={setQuery}
                genre={genre}
                onGenre={setGenre}
              />

              <MovieList movies={filtered} onBook={handleBook} />
            </main>

            <Footer />
          </div>
        }
      />

      <Route
        path="/booking"
        element={
          <div>
            <Header
              title={
                selectedMovie
                  ? selectedMovie.title
                  : "AdminEditor BookMyShow — Demo"
              }
              image={
                selectedMovie
                  ? selectedMovie.image
                  : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ0K9ZMCCspQkIk8IYuy0SIm-BHDtemrNYjw&s"
              }
            />

            <Toolbar
              layout={layout}
              setLayout={setLayout}
              selectedSeatType={selectedSeatType}
              setSelectedSeatType={setSelectedSeatType}
              setHighlightSeat={setHighlightSeat}
              setMessage={setMessage}
            />

            {message && <div className="message">{message}</div>}

            {/* <SeatGrid
              layout={layout}
              setLayout={setLayout}
              selectedSeatType={selectedSeatType}
              highlightSeat={highlightSeat}
            />

            <PreviewPanel layout={layout} /> */}

            <div className="layout-container">
              <SeatGrid
                layout={layout}
                setLayout={setLayout}
                selectedSeatType={selectedSeatType}
                highlightSeat={highlightSeat}
              />

              <PreviewPanel layout={layout} />
            </div>
          </div>
        }
      />
    </Routes>
  );
}
