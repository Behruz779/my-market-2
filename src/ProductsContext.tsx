import { Context,createContext,useState } from "react";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

interface ProductsContextType {
  products: Product[];
}

const ApiContext=createContext<ProductsContextType>({products:[]});