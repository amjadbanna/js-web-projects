import React, { useState, useEffect } from "react";
import NeighborsA from "./components/NeighborsA";
import NeighborsI from "./components/NeighborsI";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [filterType, setFilterType] = useState("");

  useEffect(() => {
    const fetchCountries = async () => {
      const res = await fetch("https://restcountries.com/v3.1/all");
      const data = await res.json();
      setCountries(data);
    };
    fetchCountries();
  }, []);

  const filterCountries = (startingLetter) => {
    const filtered = countries.filter((country) => {
      if (!country.borders) return false;
      return country.borders.some((border) =>
        border.startsWith(startingLetter)
      );
    });
    setFilteredCountries(filtered);
    setFilterType(startingLetter);
  };

  return (
    <div className="container">
      <h1>Neighboring Countries</h1>
      <button onClick={() => filterCountries("A")} className="btn">
        NEIGHBORS STARTING WITH A
      </button>
      <button onClick={() => filterCountries("I")} className="btn">
        NEIGHBORS STARTING WITH I
      </button>

      {filterType === "A" && <NeighborsA countries={filteredCountries} />}
      {filterType === "I" && <NeighborsI countries={filteredCountries} />}
    </div>
  );
}

export default App;
