import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
//import ComponentName from './assets/components/componentname.jsx'

createRoot(document.getElementById('root')).render(
//<ComponentName/>
  <App/>
)
