import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase";

const DetailedRecipe = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // If no recipe is loaded, it fetches the recipe by ID and saves it.
    if (!recipe) {
      const fetchRecipeById = async () => {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const data = await res.json();
        setRecipe(data.meals[0]);
      };
      fetchRecipeById();
    }
  }, [id, recipe]);

  // This function saves the current recipe to firestore and then updates the UI to show the user that its saved.
  const saveRecipe = async () => {
    await addDoc(collection(db, "savedRecipes"), {
      idMeal: recipe.idMeal,
      strMeal: recipe.strMeal,
      strMealThumb: recipe.strMealThumb,
    });
    setSaved(true);
  };

  if (!recipe) {
    return <div>Loading recipe details...</div>;
  }

  return (
    <div>
      <h2>{recipe.strMeal}</h2>
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        width="300"
        style={{ borderRadius: "20px" }}
      />
      <p>
        <strong>Category:</strong> {recipe.strCategory}
      </p>
      <p>
        <strong>Region:</strong> {recipe.strArea}
      </p>
      <p>
        <strong>Instructions:</strong> {recipe.strInstructions}
      </p>
      <button onClick={saveRecipe} disabled={saved}>
        {saved ? "Recipe Saved" : "Like / Save Recipe"}
      </button>
    </div>
  );
};

export default DetailedRecipe;
