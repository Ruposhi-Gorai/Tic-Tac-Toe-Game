import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import HomePage from './HomePage.jsx' //default import
import {Abc} from './Header.jsx' // named import 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HomePage/>
    <Abc/>
  </StrictMode>,
)
