export interface IProduct {
  _id: number;
  title: string;
  price: number;
  image: string;
  quantity?:number
  
}

export interface IAction {
  type: string;
  data?: any;
  _id?: string | number;
 
}

export type IData = {
  cart: IProduct[],
  products?:IProduct[]
  
};


