import "./Main.css";
import React from "react";
import ClaudeRecipe from "../ClaudeRecipe/claudeRecipe";
import IngredientList from "../ingredientList/IngredientList";
import { getRecipeFromAI } from "../../utils/ai";

export default function Main() {
  const [ingredients, setIngredients] = React.useState([]);
  const [recipe, setRecipe] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const ingredientsRef = React.useRef(null);

  // console.log("ingredientsRef:", ingredientsRef);

  React.useEffect(() => {
    if (recipe && ingredientsRef.current !== null) {
      ingredientsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [recipe]);

  async function getRecipe() {
    setIsLoading(true);
    setError("");
    setRecipe("");

    try {
      const recipeMarkdown = await getRecipeFromAI(ingredients);
      setRecipe(recipeMarkdown);
    } catch {
      setError("Unable to generate a recipe. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  function addIngredient(formData) {
    const ingredient = formData.get("ingredient")?.trim();
    if (ingredient) {
      setIngredients((prev) => [...prev, ingredient]);
    } else {
      console.log("No ingredient provided");
    }
  }

  return (
    <main className="main">
      <div className="container">
        <form action={addIngredient} className="ingredient-form">
          <input
            name="ingredient"
            aria-label="Add ingredient"
            type="text"
            placeholder="e.g. oregano"
          />
          <button type="submit">Add Ingredient</button>
        </form>

        {ingredients.length > 0 && (
          <IngredientList
            ingredientsRef={ingredientsRef}
            ingredients={ingredients}
            getRecipe={getRecipe}
            isLoading={isLoading}
            error={error}
          />
        )}

        {recipe && <ClaudeRecipe recipe={recipe} />}
      </div>
    </main>
  );
}
