import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ClassA from './Components/ClassA';
import { createContext, useReducer } from "react";


export const ThemeContext = createContext();

const themeReducer = (state, action) => {
  switch(action.type ){
    case "TOGGLE_THEME":
      return  state === "light" ? "dark" : "light";
      default:
        return state;
  }  
};

function App() {
  const [theme, dispatch] = useReducer(themeReducer, "light");

  return (
    
      <ThemeContext.Provider value={{ theme, dispatch }}>
        <div id='container' style={{backgroundColor : theme === "light" ? "white" : "grey", 
          color : theme === "light" ? "black" : "white"}}>
          <h2>Theme Changer</h2>
          <ClassA/>
        </div>
      </ThemeContext.Provider>
    
  );
}

export default App
