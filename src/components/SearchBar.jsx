import React from "react";
import PropTypes from "prop-types";
import { LocaleConsumer } from "../contexts/LocaleContext";

function SearchBar({keyword, keywordChange}){
    return(
        <section className="search-bar">
            <LocaleConsumer>
                {({language}) => {
                    return <input type="text" placeholder={ language === 'id' ? 'Cari berdasarkan judul...' : 'Search by title...'} value={keyword} onChange={(event) => keywordChange(event.target.value)} />
                }}
            </LocaleConsumer>
        </section>
    )
}

SearchBar.propTypes = {
    keyword: PropTypes.string.isRequired,
    keywordChange: PropTypes.func.isRequired,
}

export default SearchBar;