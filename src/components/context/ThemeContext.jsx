import React from 'react'

import { createContext,useState } from 'react'
 export const ThemeContext = createContext()

 export const ThemeProvider=({children})=>{
    const[dark,setdark]=useState(false)
 
 const toggleTheme= ()=>setdark(prev=>!prev)

 return(
    <ThemeContext.Provider value={{dark,toggleTheme}}>
        {children}
    </ThemeContext.Provider>
 )
 }