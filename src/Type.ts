export interface IProduct {
  id: number;
  title: string;
  price: number;
  image: string;
}

export interface IAction {
  type: string;
  data: any
}

export type IData = {
  cart: IProduct[],
};


