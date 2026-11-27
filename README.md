# Chef Claude

Chef Claude converts a user-maintained ingredient list into an actionable culinary workflow. The app sends ingredients to a server-side API route, which requests a Markdown recipe from Google Gemini.

## Live Demo

Deployment URL: `<add-your-vercel-deployment-url>`

## AI and Inference Architecture

The browser calls `POST /api/recipe` through `getRecipeFromAI(ingredientsArr)` in `src/utils/ai.js`. On Vercel, `api/recipe.js` validates the request and calls Google's `gemini-3.8-flash:generateContent` endpoint using native `fetch`.

The function sends the recipe system instructions as `system_instruction`, the ingredient list as user content, and sets `generationConfig.maxOutputTokens` to `1024`. It returns the generated text as `{ recipe }`; the UI renders it with `react-markdown` and displays a clean error if the request fails. The `GEMINI_API_KEY` is read only by the serverless function and is not included in browser code.

For local development, a dev-only Vite plugin loads environment variables and delegates `POST /api/recipe` to the same function handler.

## Tech Stack

- React 19.2 and React DOM 19.2
- Vite 8.3
- JavaScript ES modules
- Vercel Serverless Functions
- Google Gemini API (`gemini-3.8-flash` via native `fetch`)
- `react-markdown` 10.1
- Oxlint 1.81

## Project Structure

```text
.
├── api/
│   └── recipe.js
├── index.html
├── package.json
├── vite.config.js
├── public/
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── assets/
    ├── components/
    │   ├── Header/
    │   ├── Main/
    │   ├── ingredientList/
    │   └── ClaudeRecipe/
    └── utils/
        └── ai.js
```

## Setup

Requires Node.js and npm.

```bash
npm install
```

Set `GEMINI_API_KEY` in the repository-root `.env` file for local development and in Vercel Project Environment Variables for deployment. Do not prefix it with `VITE_`.

```dotenv
GEMINI_API_KEY=<your-gemini-api-key>
```

```bash
npm run dev
npm run build
npm run lint
npm run preview
```
