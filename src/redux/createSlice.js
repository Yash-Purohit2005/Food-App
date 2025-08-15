import {createSlice} from "@reduxjs/toolkit";

const cartSlice = createSlice({

    name:"cart",
    initialState:[],
    reducers:{
        AddItem:(state,action)=>{
            const existingItem = state.find(item => item.id === action.payload.id);
            if (existingItem) {
              existingItem.quantity += 1;
            } else {
              state.push({ ...action.payload, quantity: 1 });
            }
        },

        DeleteItem: (state, action) => {
            return state.filter(item => item.id !== action.payload);
          },

        IncrementItem:(state,action) =>{
            
           const item = state.find(item => item.id === action.payload);
            if (item) {
              item.quantity += 1;
            }
          },

        DecrementItem: (state, action) => {
            const item = state.find(item => item.id === action.payload);
            if (item && item.quantity > 1) {
              item.quantity -= 1;
            } 
          },
    
    }
    

})

export const {AddItem,DeleteItem,IncrementItem,DecrementItem} = cartSlice.actions;
export default cartSlice.reducer;