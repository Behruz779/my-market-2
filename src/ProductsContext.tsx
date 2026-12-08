import { useReducer, createContext, } from "react";
import type { IAction, IData, IProduct } from "./Type.ts";

export const DataContext = createContext<any>(null)
export const DispatchContext = createContext<any>(null)

function ProductsContext({ children }: any) {
  const initialState: IData = {
    cart: [],
  }

  const reducer = (state: IData, action: IAction): IData => {
    switch (action.type) {
      case 'SET_PRODUCTS':
        return {
          ...state,
          products: action.data
        };

      case 'ADD': {
        const existingIndex = state.cart.findIndex(
          (item: IProduct) => String(item._id) === String(action.data._id)
        );

        if (existingIndex > -1) {
          const updatedCart = [...state.cart];
          updatedCart[existingIndex] = {
            ...updatedCart[existingIndex],
            quantity: (updatedCart[existingIndex].quantity || 1) + 1
          };
          return {
            ...state,
            cart: updatedCart
          };
        } else {
          return {
            ...state,
            cart: [...state.cart, { ...action.data, quantity: 1 }]
          };
        }
      };
      case '+': 
        return {
          ...state,
          cart: state.cart.map((item: IProduct) =>
             String(item._id) === String(action._id) 
          ? { ...item, quantity: (item.quantity || 1) + 1 }:item)
        };
    
        case '-':
          return{
            ...state, 
            cart:state.cart.map((item:IProduct)=>String(item._id)===String(action._id)? {...item,quantity:(item.quantity ||1)-1}:item)
          }
     

      case 'REMOVE':
        return {
          ...state,
          cart: state.cart.filter(
            (item: IProduct) => String(item._id) !== String(action._id)
          )
        };
      default:
        return state;
    }
  };

  const [products, dispatch] = useReducer(reducer, initialState)


  return (

    <DataContext value={products}>
      <DispatchContext value={dispatch}>
        {children}
      </DispatchContext>
    </DataContext>


  )
}

export default ProductsContext
