
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
// import { CartContextProvider } from './context/CartProvider.tsx'
import React, { Profiler } from 'react'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* <Profiler id='profiler' > */}
    <App />
    {/* </Profiler> */}
  </React.StrictMode>
)
