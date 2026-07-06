import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// import Axios from 'axios';


/*
Declared but not in use - DELETE if Vercel deployment works without it
let Here: PdfFormat[] = []; // Declare it globally

const database_product_info = async () => {
  const response = await Axios.post('http://localhost:8081/homepage');
  console.log('response.data = ', response.data);   
  Here = response.data;
}
*/

// template for 1 product
export interface IProduct {
  partNumber: string;
  name: string;
  quantity: number;
  price: number;
  color: string;
  layout: string;
}

export interface PdfFormat {
  [key: string]: any; 
}

//Products will be an array of Iproduct elements
export interface IShoppingCartState {
  products: PdfFormat[];
}

//make our intital state an empty array -- of type IShoppingCartState (e.g. products: [{PdfFormat}, {PdfFormat}, ...]) 
// same as saying const initialState = { product: [] }
const initialState: IShoppingCartState = {
  products: []
};

// using the createSlice func. from Redux
const shoppingCartSlice = createSlice({
  name: 'shoppingCart',
  initialState, //already defined above
  reducers: {
    addProduct: (state, action: PayloadAction<PdfFormat>) => {

      const itemInCart = state.products.find((cartItem) => (cartItem.name === action.payload.name) && (cartItem.layout === action.payload.layout));

      if (itemInCart) {
        itemInCart.quantity += 1;
        itemInCart.price += itemInCart.price;
      } else state.products.push(action.payload);
    },

    removeFromCart: (state, action: PayloadAction<number>) => {

      state.products.splice(action.payload, 1);

    },

    innerSubtraction: (state, action: PayloadAction<number>) => {

      if (state.products[action.payload].quantity < 2) {
        state.products.splice(action.payload, 1);
      } else {
        let amount_to_minus = state.products[action.payload].price / state.products[action.payload].quantity;
        state.products[action.payload].price -= amount_to_minus;

        state.products[action.payload].quantity -= 1;
        console.log(state.products[action.payload].price);
      }
    },

    innerAddition: (state, action: PayloadAction<number>) => {
      let amount_to_add = state.products[action.payload].price / state.products[action.payload].quantity;
      state.products[action.payload].price += amount_to_add;

      state.products[action.payload].quantity += 1;
    },


    clearCart: (state) => {
      state.products = [];
    },

  }
});

export const { addProduct } = shoppingCartSlice.actions; // Export actions to be used in components
export const { removeFromCart, innerAddition, innerSubtraction, clearCart } = shoppingCartSlice.actions; // Export actions to be used in components

export default shoppingCartSlice.reducer; // Export reducer to be used in the Store
