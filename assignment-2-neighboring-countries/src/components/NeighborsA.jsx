import React from "react";

function NeighborsA({ countries }) {
  return (
    <div>
      <h2>Countries with Neighbors Starting with "A"</h2>
      {countries.map((country) => (
        <div key={country.official}>
          <h3>{country.name.official}</h3>
          <p>Capital: {country.capital ? country.capital[0] : "N/A"}</p>
          <img src={country.flags.png} alt={`${country.name.official} flag`} />
          <p>
            Neighbors:{" "}
            {country.borders
              .filter((border) => border.startsWith("A"))
              .join(", ") || "None"}
          </p>
        </div>
      ))}
    </div>
  );
}
export default NeighborsA;
