import {createRoot} from 'react-dom/client'
import './index.css'
import {RouterProvider} from "react-router-dom";
import router from "./Router.tsx";
import ProductsContext from "./ProductsContext.tsx";


createRoot(document.getElementById('root')!).render(
  <ProductsContext>
    <RouterProvider router={router}/>
  </ProductsContext>
)
