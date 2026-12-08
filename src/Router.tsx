import {createBrowserRouter} from "react-router-dom";
import App from "./App";

import CartPage from "./CartPage";
import ProductDetailPage from "./ProductDetailPage";
import Footer from "./Footer";
import Header from "./Header";


const router = createBrowserRouter([
  {path: "/", element: <App/>},
  {path: "/cart", element: <CartPage/>},
 {
    path: "/product/:id",
    element: <ProductDetailPage/>,
  },
  {path: "Footer", element: <Footer/>},
  {path: "Header", element:<Header/>}
]);

export default router;
