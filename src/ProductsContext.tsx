import {useReducer, createContext,} from "react";
import type {IAction, IData,} from "./Type.ts";

export const DataContext = createContext<any>(null)
export const DispatchContext = createContext<any>(null)

function ProductsContext({children}: any) {
  const initialState: IData = {
    cart: [],
  }

  const reducer = (state: IData, action: IAction): IData => {
    console.log(action)
    switch (action.type) {
      case 'ALL':
        return state
      case 'ADD':
        return{
          ...state,
          cart:[...state.cart,action.data]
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
