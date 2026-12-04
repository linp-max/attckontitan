import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const frontendDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const backendDirectory = path.resolve(frontendDirectory, '..', 'backend')
const apiHealthUrl = `http://127.0.0.1:${process.env.PORT || 3001}/health`
const backend = spawn(process.execPath, ['server.js'], {
  cwd: backendDirectory,
  stdio: 'inherit',
})

let frontend
let stopping = false

function stop(exitCode) {
  if (stopping) return
  stopping = true
  process.exitCode = exitCode
  frontend?.kill()
  backend.kill()
}

async function waitForDatabase() {
  const timeout = Date.now() + 30000

  while (Date.now() < timeout && !stopping) {
    try {
      const response = await fetch(apiHealthUrl)
      if (response.ok) return
    } catch {
      // The API may still be starting.
    }

    await new Promise((resolve) => setTimeout(resolve, 500))
  }

  if (!stopping) {
    throw new Error('La API o MySQL no estuvieron disponibles en 30 segundos.')
  }
}

process.on('SIGINT', () => stop(0))
process.on('SIGTERM', () => stop(0))

backend.on('error', (error) => {
  console.error('No se pudo iniciar la API:', error)
  stop(1)
})

backend.on('exit', (code) => {
  if (!stopping) {
    console.error('La API se detuvo inesperadamente.')
    stop(code || 1)
  }
})

try {
  await waitForDatabase()
  if (!stopping) {
    frontend = spawn(process.execPath, ['node_modules/vite/bin/vite.js'], {
      cwd: frontendDirectory,
      stdio: 'inherit',
    })
    frontend.on('error', (error) => {
      console.error('No se pudo iniciar el frontend:', error)
      stop(1)
    })
    frontend.on('exit', (code) => stop(code || 0))
  }
} catch (error) {
  console.error(error.message)
  stop(1)
}
