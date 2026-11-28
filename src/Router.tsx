import {createBrowserRouter} from "react-router-dom";
import App from "./App";

import CartPage from "./CartPage";
import ProductDetailPage from "./ProductDetailPage";


const router = createBrowserRouter([
  {path: "/", element: <App/>},
  {path: "/cart", element: <CartPage/>},
 {
    path: "/product/:id",
    element: <ProductDetailPage/>,
  },
]);

export default router;
