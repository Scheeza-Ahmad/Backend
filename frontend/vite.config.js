import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server:{
    proxy:{
      '/api':'http://localhost:4000'
    }//iski wajah sa yeh append ho jai ga aur na sirf append hoga bulka yeh likh diya jai ga ka jo bhi aa raaha hai woh isi url sa aa raha hai to CORS ka masla hal ho jai ga
  },
  plugins: [react()],
})
