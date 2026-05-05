import React, { useState } from "react";
import { Link } from "react-router-dom";

const Restaurant = ({ recipes, setRecipes }) => {
  const [Vegetarian, setVegetarian] = useState(false);

  // It gets all meals from the API and stores them in state.
  const fetchRecipes = async () => {
    const res = await fetch(
      "https://www.themealdb.com/api/json/v1/1/search.php?s"
    );
    const data = await res.json();
    setRecipes(data.meals || []);
  };

  // If the checkbox is checked, it filters meals to show only vegetarian ones, if its unchecked, it shows all the meals again.
  const checkboxChange = (e) => {
    setVegetarian(e.target.checked);
    if (e.target.checked) {
      const vegetarianMeals = recipes.filter((recipe) =>
        recipe.strCategory?.toLowerCase().includes("vegetarian")
      );
      setRecipes(vegetarianMeals);
    } else {
      fetchRecipes();
    }
  };

  return (
    <div style={{ display: "block", padding: "20px" }}>
      <button onClick={fetchRecipes} style={{ margin: "20px" }}>
        Show Meals
      </button>
      <label>Vegetarian</label>
      <input type="checkbox" checked={Vegetarian} onChange={checkboxChange} />
      <div className="containerimg">
        <ul style={{ padding: "0", textAlign: "center" }}>
          {recipes.map((recipe) => (
            <li
              className="container-ul"
              key={recipe.idMeal}
              style={{ display: "block", textAlign: "center" }}
            >
              <h3>{recipe.strMeal}</h3>
              <img
                src={recipe.strMealThumb}
                alt=""
                width="300"
                style={{
                  display: "block",
                  padding: "10px",
                  width: "200px",
                  borderRadius: "20px",
                }}
              />

              <Link
                to={`/recipe/${recipe.idMeal}`}
                state={{ recipe }}
                style={{ display: "block", padding: "10px" }}
              >
                <button>Take Me to the Recipe</button>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Restaurant;
