import React, { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "./firebase";
import { Link } from "react-router-dom";

const RecipesSaved = () => {
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch saved recipes from Firestore (db) collection, map them to go through each object, then save each recipe as an object in the array

  const fetchSavedRecipes = async () => {
    setLoading(true);
    const querySnapshot = await getDocs(collection(db, "savedRecipes"));
    const recipes = querySnapshot.docs.map((document) => ({
      ...document.data(),
      id: document.id,
    }));
    setSavedRecipes(recipes);
    setLoading(false);
  };

  useEffect(() => {
    fetchSavedRecipes();
  }, []);

  const handleDelete = async (recipeId) => {
    await deleteDoc(doc(db, "savedRecipes", recipeId));
    fetchSavedRecipes();
  };

  if (loading) return <div>Loading saved recipes...</div>;

  return (
    <div>
      <h2>Saved Recipes</h2>
      {savedRecipes.length === 0 ? (
        <p>No saved recipes found.</p>
      ) : (
        <ul style={{ textAlign: "center", padding: "0" }}>
          {savedRecipes.map((recipe) => (
            <li key={recipe.id} className="container-ul">
              <h3>{recipe.strMeal}</h3>
              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                width={300}
                style={{
                  display: "block",
                  tectAlign: "center",
                  borderRadius: "30px",
                  padding: "20px 0",
                }}
              />
              <button onClick={() => handleDelete(recipe.id)}>Delete</button>
            </li>
          ))}
          <Link to="/">Go Back</Link>
        </ul>
      )}
    </div>
  );
};

export default RecipesSaved;
