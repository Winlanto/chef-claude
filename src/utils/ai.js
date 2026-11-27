export async function getRecipeFromAI(ingredientsArr) {
  const response = await fetch("/api/recipe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ingredients: ingredientsArr }),
  });

  if (!response.ok) {
    throw new Error("Recipe request failed. Please try again.");
  }

  const data = await response.json();
  return data.recipe;
}
