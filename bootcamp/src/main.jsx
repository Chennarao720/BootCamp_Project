
import { createRoot } from 'react-dom/client'
import './index.css'

import { RouterProvider } from 'react-router-dom'
import routes from "./routing/Routes"
import CreateBootCamp from './components/CreateBootCamp'
import UpdateBootCamp from './components/UpdateBootCamp'
import CreateCourse from './components/CreateCourse'
import GlobalContext from './components/GlobalContext'
import { CartProvider } from './components/CartContext'

createRoot(document.getElementById('root')).render(
  <>
   <CartProvider>
  <GlobalContext>
  <RouterProvider router={routes}></RouterProvider>
  </GlobalContext>
  </CartProvider>
  
  
  </>
)
