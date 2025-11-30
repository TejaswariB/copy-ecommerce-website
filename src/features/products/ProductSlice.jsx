import Products from '../../ProductsContent';
import { createSlice } from '@reduxjs/toolkit';

const initialState={
    items:Products, // All products (original list)
    filteredItems:Products,// Products shown after filtering/searching
    searchTerm:"",// What the user types in the search bar
    selectedCategory:"All"
};
 //search product and search cateogry

const filterProducts = (state)=>
{
    return state.items.filter((product)=>{
        const matchSearch = product.title
        .toLowerCase()
        .includes(state.searchTerm.toLowerCase());
const matchCategory = state.selectedCategory === "All" || product.category === state.selectedCategory;

        return matchSearch && matchCategory;
    });
};

const productSlice = createSlice({
    name:"products",
    initialState,
    reducers:{
        setSearchTerm:(state,action) =>
        {
            state.searchTerm = action.payload
            state.filteredItems = filterProducts(state);
        },
        setSelectedCategory : (state,action)=>
        {
            state.selectedCategory = action.payload;
            state.filteredItems = filterProducts(state);

        }
    },
}

);
export const {setSearchTerm, setSelectedCategory}=productSlice.actions;
export default productSlice.reducer;