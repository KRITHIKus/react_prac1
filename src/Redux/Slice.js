import { createSlice } from "@reduxjs/toolkit";


export const counterSlice= createSlice(
    {
        name:"counter",
        initialState:{value:0},
        reducers:{
            inc:(state)=>{
                state.value +=1
            },
            dec:(state)=>{
                state.value -=1
            },
            res:(state)=>{
                state.value =0
            },
            incby:(state,action)=>{state.value+=action.payload}
        }
    }
)

export const{inc,dec,res,incby}=counterSlice.actions

export const King= counterSlice.reducer;