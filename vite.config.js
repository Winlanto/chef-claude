import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import recipeHandler from './api/recipe.js'

function recipeApiPlugin(mode) {
  return {
    name: 'recipe-api',
    configureServer(server) {
      Object.assign(process.env, loadEnv(mode, process.cwd(), ''))

      server.middlewares.use(async (req, res, next) => {
        if (req.url?.split('?')[0] !== '/api/recipe') {
          return next()
        }

        const response = {
          status(statusCode) {
            res.statusCode = statusCode
            return this
          },
          json(data) {
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(data))
            return this
          },
        }

        if (req.method === 'POST') {
          try {
            const chunks = []
            for await (const chunk of req) {
              chunks.push(chunk)
            }
            req.body = JSON.parse(Buffer.concat(chunks).toString())
          } catch {
            return response.status(400).json({ error: 'Invalid JSON body' })
          }
        }

        return recipeHandler(req, response)
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), recipeApiPlugin(mode)],
}))
