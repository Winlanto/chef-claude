export default function IngredientList({
  ingredients,
  getRecipe,
  ingredientsRef,
  isLoading,
  error,
}) {
  const ingredientListItems = ingredients.map((ingredient) => (
    <li key={ingredient} className="ingredient">
      {ingredient}
    </li>
  ));

  return (
    <div className="ingredient-list-container">
      <h2 className="ingredient-title">Ingredients:</h2>
      <ul className="ingredient-list" aria-live="polite">
        {ingredientListItems}
      </ul>
      {ingredients.length > 2 && (
        <section className="get-recipe-container">
          <div className="get-recipe-text-container" ref={ingredientsRef}>
            <h3 className="get-recipe-title">Ready for a recipe?</h3>
            <span className="get-recipe-text">
              Generate a recipe based on your ingredients.
            </span>
          </div>
          <button
            className="get-recipe-button"
            type="button"
            onClick={getRecipe}
            disabled={isLoading}
          >
            {isLoading ? "Generating..." : "Generate recipe"}
          </button>
        </section>
      )}
      {error && (
        <p className="recipe-error" role="alert" aria-live="assertive">
          {error}
        </p>
      )}
    </div>
  );
}
