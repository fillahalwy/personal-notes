import React from "react";
import { LocaleConsumer } from "../contexts/LocaleContext";
import { SiGoogletranslate } from 'react-icons/si';

function ToggleLanguage(){
    return (
       <LocaleConsumer>
            {({toggleLanguage}) => {
                return <button className="toggle-locale" onClick={toggleLanguage}><SiGoogletranslate /></button>
            }}
       </LocaleConsumer>
    )
}

export default ToggleLanguage;