import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface IDownload {
  name: string;
  image: string;
  downloadLink: string;
}

export interface IDownloadArray {
  products: IDownload[];
}

const initialState: IDownloadArray = {
  products: [],
}

const downloadCartSlice = createSlice ({

  name: 'downloadCart',
  initialState,
  reducers: {
        saveProductinfo: (state, action: PayloadAction<IDownload[]>) => 
        {
          console.log("In DownloadCartSlice.tsx. Saving products reducer: ", action.payload);

          state.products = action.payload;
        },


  },

});

export const { saveProductinfo } = downloadCartSlice.actions; // Export actions to be used in components
export default downloadCartSlice.reducer; // Export reducer to be used in the Store