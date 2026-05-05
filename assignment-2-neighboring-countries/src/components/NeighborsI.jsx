import React from "react";

function NeighborsI({ countries }) {
  return (
    <div>
      <h2>Countries with Neighbors Starting with "I"</h2>
      {countries.map((country) => (
        <div key={country.official}>
          <h3>{country.name.official}</h3>
          <p>Capital: {country.capital ? country.capital[0] : null}</p>
          <img src={country.flags.png} alt={`${country.name.official} flag`} />
          <p>
            Neighbors:{" "}
            {country.borders
              .filter((border) => border.startsWith("I"))
              .join(", ") || "None"}
          </p>
        </div>
      ))}
    </div>
  );
}
export default NeighborsI;
