import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Restaurant from "./Restaurant";
import Detailedrecipe from "./Detailedrecipe";
import RecipesSaved from "./RecipesSaved";

function App() {
  const [recipes, setRecipes] = useState([]);

  return (
    <Router>
      <div>
        <h1>Taste of Waterloo</h1>
        <p>
          <button>
            <Link to="/">Home</Link>
          </button>{" "}
          ||{" "}
          <button>
            <Link to="/saved">Saved Recipes</Link>
          </button>
        </p>

        <Routes>
          <Route
            path="/"
            element={<Restaurant recipes={recipes} setRecipes={setRecipes} />}
          />
          <Route path="/recipe/:id" element={<Detailedrecipe />} />
          <Route path="/saved" element={<RecipesSaved />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
