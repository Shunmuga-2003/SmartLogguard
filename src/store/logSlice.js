import {createSlice} from "@reduxjs/toolkit";
const logSlice=createSlice({
    name:'logs',
    initialState:{
        logs:[],
        totalLogs:0,
    },
    reducers:{
        addLog:(state,action)=>{
            state.logs.push(action.payload)
            if(state.logs.length>100) state.logs.pop()
            state.totalLogs+=1
        },
        setLogs:(state,action)=>{
            state.logs=action.payload.logs
            state.totalLogs=action.payload.totalLogs
        },
    },
})
export const {addLog,setLogs}=logSlice.actions
export default logSlice.reducer