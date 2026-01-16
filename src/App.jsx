import React, { useState, useEffect } from "react";
/*
  INSTRUCTION:
  - import fetchShows, fetchGenres, fetchTypes, fetchYears functions from the utils/api.js file
*/
import { fetchShows, fetchGenres, fetchTypes, fetchYears } from "./utils/api.js";

function App() {
    const [shows, setShows] = useState([]);
    const [genres, setGenres] = useState([]);
    const [types, setTypes] = useState([]);
    const [years, setYears] = useState([]);

    const [year, setYear] = useState("");
    const [genre, setGenre] = useState("");
    const [type, setType] = useState("");
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("");

    /*
  INSTRUCTIONS:
  - use useState to store the data for the shows, genre, types, and years
  - use useState to store the data for the category, difficulty, price, search, and sort
  */

    /*
  INSTRUCTIONS:
  - use useEffect to fetch the data for the shows using the fetchShows function
  - use useEffect to fetch the data for the genre using the fetchGenres function
  - use useEffect to fetch the data for the types using the fetchTypes function
  - use useEffect to fetch the data for the years using the fetchYears function
  */
    useEffect(() => {
        fetchGenres().then((data) => setGenres(data));
        fetchTypes().then((data) => setTypes(data));
        fetchYears().then((data) => setYears(data));
    }, []);
    useEffect(() => {
        fetchShows({
            search,
            genre,
            type,
            year,
            sort,
        }).then(setShows);
    }, [search, genre, type, year, sort]);

    return (
        <div className="app">
            <h1>Netflix shows</h1>
            <input type="text" placeholder="Search by title" value={search} onChange={(e) => setSearch(e.target.value)} />
            <select value={genre} onChange={(e) => setGenre(e.target.value)} className="filters">
                <option value="">All Genres</option>
                {genres.map((cat) => (
                    <option key={cat} value={cat}>
                        {cat}
                    </option>
                ))}
            </select>
            <select value={type} onChange={(e) => setType(e.target.value)} className="filters">
                <option value="">All Types</option>
                {types.map((d) => (
                    <option key={d} value={d}>
                        {d}
                    </option>
                ))}
            </select>
            <select value={year} onChange={(e) => setYear(e.target.value)} className="filters">
                <option value="">All Years</option>
                {years.map((p) => (
                    <option key={p} value={p}>
                        {p}
                    </option>
                ))}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="filters">
                <option value="">No Sorting</option>
                <option value="title">Sort by Title</option>
                <option value="year">Sort by years </option>
            </select>
            <div className="card-container">
                {shows.map((show) => (
                    <div key={show.title}>
                        <div className="card">
                            <span className="card-show">{show.genre}</span>
                            <h3 className="card-title">{show.title}</h3>
                            <p className="card-type">Type: {show.type}</p>
                            <p className="card-year">Year: {show.year}</p>
                        </div>
                    </div>
                ))}
            </div>
            {/*
      INSTRUCTIONS:
      - Add a search input for searching by title
      - Add a selector for filtering by category
      - Add a selector for filtering by difficulty
      - Add a selector for filtering by price
      - Add a selector for sorting
      */}

            {/*
      INSTRUCTIONS:
      - Display the shows in the following card format:
        - 3 columns in a row for desktop
        - 2 columns in a row for tablet
        - 1 column in a row for mobile
      - For each course, display the following information in the card:
        - Show category
        - Show title
        - Show difficulty
        - Show price
      - If no shows are found, display a message saying "No shows found"
      */}
        </div>
    );
}

export default App;
