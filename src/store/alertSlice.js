import { createSlice } from '@reduxjs/toolkit'
const alertSlice=createSlice({
    name:'alerts',
    initialState:{
        alerts:[],
        totalAlerts:0,
        highSeverityAlerts:0,
    },
    reducers:{
        addAlert:(state,action)=>{
            state.alerts.unshift(action.payload)
            if(state.alerts.length>50) state.alerts.pop()
            if(action.payload.severity==='HIGH'){
                state.highSeverityAlerts+=1
            }
        },
        setAlerts:(state,action)=>{
            state.alerts=action.payload
            state.highSeverityAlerts=action.payload.filter(alert=>alert.severity==='HIGH').length
        },
    },
})
export const {addAlert,setAlerts}=alertSlice.actions    
export default alertSlice.reducer