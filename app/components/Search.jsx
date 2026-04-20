"use client"


import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import "./search.css"


export function Search() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");

  useEffect(() => {
    const query = searchParams.get("q");
    setSearchQuery(query || "");
  }, [searchParams]);

  const handleSearch = (event) => {
    event.preventDefault();

    const encodedSearchQuery = encodeURI(searchQuery);
    if (searchQuery) {
      router.push(`/search?q=${encodedSearchQuery}`)
    }
  };

  return (
    <div className="SearchContainer">
      <form className="Search">
        <input
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          className="SearchInput"
          onSubmit={handleSearch}
          id="searchInput"
          placeholder="Search..."
          type="text"
          aria-label="Search"
        />
        <button onClick={handleSearch} aria-label="Search" className="SearchButton">
          Search {">"}
        </button>
      </form>
    </div>
  );
}

export function SearchComponentLoader() {
  return (
    <div className="SearchContainer">
      <div className="Search">
        <input
          className="SearchInput"
          id="searchInput"
          placeholder="Search..."
          type="text"
          aria-label="Search"
        />
        <button aria-label="Search" className="SearchButton">
          Search {">"}
        </button>
      </div>
    </div>)
}