import React from "react";
import { LocaleConsumer } from "../contexts/LocaleContext";
import { FiMoon, FiSun } from "react-icons/fi";

function ToggleTheme(){
    return(
        <LocaleConsumer>
            {({theme, toggleTheme}) => {
                return <button className="toggle-theme" onClick={toggleTheme}>{ theme === 'dark' ? <FiSun /> : <FiMoon /> }</button>
            }}
        </LocaleConsumer>
    )
}

export default ToggleTheme;