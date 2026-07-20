import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  console.log("mode", mode);
  // Load env file based on the current mode
  const env = loadEnv(mode, process.cwd(), '')
  console.log("env", env.VITE_PORT, env.VITE_HOST);
  return {
    plugins: [react()],
    server: {
      port: parseInt(env.VITE_PORT) || 5173,
      host: env.VITE_HOST || "localhost",
    }
  }
})
