# Chef Claude

Chef Claude converts a user-maintained ingredient list into an actionable culinary workflow. The app sends ingredients to a server-side API route, which requests a Markdown recipe from Google Gemini.

## Live Demo

Deployment URL: https://chef-claude-six-eta.vercel.app

## AI and Inference Architecture

The browser calls `POST /api/recipe` through `getRecipeFromAI(ingredientsArr)` in `src/utils/ai.js`. On Vercel, `api/recipe.js` validates the request and calls Google Gemini using native `fetch`. The primary model is `gemini-3.5-flash-lite`, with server-side fallbacks to `gemini-3.7-flash` and `gemini-3.8-flash`; each model request has a 12-second timeout.

The function sends the recipe system instructions as `system_instruction`, the ingredient list as user content, and sets `generationConfig.maxOutputTokens` to `1024`. It returns the generated text as `{ recipe }`; the UI renders it with `react-markdown` and displays a clean error if the request fails. The `GEMINI_API_KEY` is read only by the serverless function and is not included in browser code.

For local development, a dev-only Vite plugin loads environment variables and delegates `POST /api/recipe` to the same function handler.

## Tech Stack

- React 19.2 and React DOM 19.2
- Vite 8.3
- JavaScript ES modules
- Vercel Serverless Functions
- Google Gemini API (`gemini-3.5-flash-lite` primary; `gemini-3.7-flash` and `gemini-3.8-flash` fallbacks via native `fetch`, 12-second per-request timeout)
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

## License

This project is licensed under the [MIT License](./LICENSE).
