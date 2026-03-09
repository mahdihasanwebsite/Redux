import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value : 0 ,
}

export const counterSlice = createSlice ({
    name : "counter",
    initialState ,
    reducers : {
        plus: (state,action)=> {

            if (state.value < 30){
                state.value += action.payload
            }            
           
            
        },
        minus: (state, action)=> {
          if(state.value > 0){
            state.value -= action.payload
          }
           
            
        }
    }
})

export const {plus , minus} = counterSlice.actions
export default counterSlice.reducer