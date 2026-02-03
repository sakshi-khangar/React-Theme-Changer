import { useContext } from "react";  
import { ThemeContext } from "../App"; 

const ClassC = () => {
    const { theme, dispatch } = useContext(ThemeContext);

  return (
     <div>
      <h3>Current Theme: {theme}</h3>
      <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
        Toggle Theme
      </button>
    </div>
  )
}

export default ClassC
