import React from "react";
import { Link } from 'react-router-dom';
import { LocaleConsumer } from "../contexts/LocaleContext";

function Navigation() {
    return (
        <LocaleConsumer>
            {({language}) => {
                return(
                    <nav className="navigation">
                        <ul>
                            <li><Link to="/archives">{ language === 'id' ? 'Terarsip' : 'Archived' }</Link></li>
                        </ul>
                    </nav>
                )
            }}
        </LocaleConsumer>
    )
}

export default Navigation;