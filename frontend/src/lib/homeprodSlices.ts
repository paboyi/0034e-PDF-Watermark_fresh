import { createSlice, PayloadAction } from '@reduxjs/toolkit';


// Interface: holds the shape of product information from backend
export interface homeprodPdf
{
    name: string;
    img: string;
    productPage: string;
}

export interface homeprodArray
{
    productsArray: homeprodPdf[];
    savedPdfFromBackend: homeprodPdf[] | null;
}

const initialState: homeprodArray = {
    productsArray: [],
    savedPdfFromBackend: null, 
};


const homeprodSlice = createSlice({ 

    name: 'homeprod',
    initialState,
    reducers: {
        saveProductinfo: (state, action: PayloadAction<homeprodPdf[]>) =>
        {
            console.log('from homeprodSlice: ');
            const savedPdfFromBackend = action.payload;
            console.log(savedPdfFromBackend);


            state.savedPdfFromBackend = savedPdfFromBackend;
            console.log("state",state.savedPdfFromBackend)
        },
        
    }
});

export const { saveProductinfo } = homeprodSlice.actions; // Export actions to be used in components
export default homeprodSlice.reducer; // Export reducer to be used in the Store
