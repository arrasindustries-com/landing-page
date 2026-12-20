import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from "path"
import { execSync } from "node:child_process"
import { existsSync, readFileSync, statSync } from "node:fs"

/** Output of a git command, or "" when git or the repository is missing. */
function git(command: string): string {
  try {
    return execSync(`git ${command}`, { stdio: ["ignore", "pipe", "ignore"] }).toString().trim()
  } catch {
    return ""
  }
}

/**
 * Short commit hash printed in the footer title block. Vercel exposes it as
 * an environment variable; locally it comes from git, with a "+" when the
 * build includes changes that are not committed, so the stamp never names a
 * commit the files do not match. "dev" when neither is available (for
 * example a source archive without the .git folder).
 */
function buildRevision(): string {
  const fromEnv = process.env.VERCEL_GIT_COMMIT_SHA?.trim()
  if (fromEnv) return fromEnv.slice(0, 7)
  const hash = git("rev-parse --short=7 HEAD")
  if (!hash) return "dev"
  return git("status --porcelain") ? `${hash}+` : hash
}

/** True when `relative` names an existing file inside `dir`, never outside it. */
function hasFile(dir: string, relative: string): boolean {
  const file = path.join(dir, relative)
  return file.startsWith(dir + path.sep) && existsSync(file) && statSync(file).isFile()
}

const NOT_FOUND_FILE = "404.html"

/**
 * Makes `vite preview` answer like the production host, which serves the
 * output folder as plain files: /about is about/index.html, /about/ is
 * redirected to /about, and an address that matches no file gets 404.html
 * with status 404. Without it the preview falls back to the home page for
 * every route, so the per-route HTML would never be seen locally.
 */
function staticRoutesPreview(): Plugin {
  return {
    name: "static-routes-preview",
    configurePreviewServer(server) {
      const outDir = path.resolve(server.config.root, server.config.build.outDir)
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.url ?? "/", "http://localhost")
        const pathname = decodeURIComponent(url.pathname)

        if (pathname.length > 1 && pathname.endsWith("/")) {
          res.statusCode = 308
          res.setHeader("Location", pathname.replace(/\/+$/, "") + url.search)
          res.end()
          return
        }
        if (hasFile(outDir, pathname)) return next()

        const page = path.join(pathname, "index.html")
        if (hasFile(outDir, page)) {
          req.url = page + url.search
          return next()
        }
        res.statusCode = 404
        res.setHeader("Content-Type", "text/html; charset=utf-8")
        res.end(
          hasFile(outDir, NOT_FOUND_FILE) ? readFileSync(path.join(outDir, NOT_FOUND_FILE)) : "Not found",
        )
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), staticRoutesPreview()],
  define: {
    __BUILD_REV__: JSON.stringify(buildRevision()),
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Hashed build output goes to /static/ so vercel.json can cache it as immutable.
    assetsDir: "static",
    // Read by scripts/prerender-meta.mjs to preload each route's own chunks
    // and the two text fonts; the script deletes it from the output.
    manifest: true,
    chunkSizeWarningLimit: 750,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;

          if (
            id.includes("/react/") ||
            id.includes("/react-dom/") ||
            id.includes("/scheduler/")
          ) {
            return "react-core";
          }

          if (id.includes("/lucide-react/")) {
            return "icons";
          }

          return "vendor";
        },
      },
    },
  },
})
