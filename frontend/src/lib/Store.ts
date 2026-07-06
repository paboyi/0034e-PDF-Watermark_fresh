import { configureStore } from '@reduxjs/toolkit';
import shoppingCartReducer from './slices/ShoppingCartSlice';
import homeprodReducer from './homeprodSlices';
import downloadCartReducer from './downloadCartSlice';

const STORAGE_SHOPPING_CART_KEY = 'shopping-cart';

// const localStorageMiddleware =
//   ({ getState }: any): any =>
//   (next: any) =>
//   (action: any) => {
//     const result = next(action);
//     localStorage.setItem(STORAGE_SHOPPING_CART_KEY, JSON.stringify(getState()));
//     return result;
//   };

  const localStorageMiddleware = 
  (store: any) => 
  (next: any) => 
  (action: any) => {
  const result = next(action);
  localStorage.setItem(STORAGE_SHOPPING_CART_KEY, JSON.stringify(store.getState()));
  return result;
};

const localStorageState = () => {
  const localState = localStorage.getItem(STORAGE_SHOPPING_CART_KEY);
  if (localState) return JSON.parse(localState);
};

export const Store = configureStore({
  reducer: {
    shoppingCart: shoppingCartReducer,
    homeprod: homeprodReducer,
    downloadCart: downloadCartReducer,
  } as any,
  preloadedState: localStorageState() as any,
  // middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(localStorageMiddleware)
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(localStorageMiddleware) as any,
});


export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;
