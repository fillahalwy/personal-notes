import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { FiPlusCircle } from 'react-icons/fi';
import { getArchivedNotes } from "../utils/network-data";
import { LocaleConsumer } from "../contexts/LocaleContext";
import SearchBar from "../components/SearchBar";
import NoteList from "../components/NoteList";

function ArchivesPage(){
    const [searchParams, setSearchParams] = useSearchParams();
    const [notes, setNotes] = useState([]);
    const [keyword, setKeyword] = useState(() => {
        return searchParams.get('keyword') || ''
    });
    const [initializing, setInitializing] = useState(true);

    useEffect(() => {
        getArchivedNotes().then(({data}) => {
            setNotes(data);
            setInitializing(false);
        });
    }, []);

    function onKeywordChangeHandler(keyword){
        setKeyword(keyword);
        setSearchParams({keyword});
    }

    const onAddClickHandler = useNavigate();

    const filteredNotes = notes.filter((note) => {
        return note.title.toLowerCase().includes(
            keyword.toLowerCase()
        );
    });

    if(initializing){
        <section className="archives-page">
            <h2>Catatan Arsip</h2>
            <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
            <p>Loading...</p>
            <div className="homepage__action">
                <button className="action" type="button" onClick={() => onAddClickHandler("/notes/new")}>
                    <FiPlusCircle />
                </button>
            </div>
        </section>
    }

    return(
        <section className="archives-page">
            <LocaleConsumer>
                {({language}) => {
                    return <h2>{language === 'id' ? 'Catatan Arsip' : 'Archive Note'}</h2>
                }}
            </LocaleConsumer>
            <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />
            <NoteList notes={filteredNotes} />
            <div className="homepage__action">
                <button className="action" type="button" onClick={() => onAddClickHandler("/notes/new")}>
                    <FiPlusCircle />
                </button>
            </div>
        </section>
    )

}

export default ArchivesPage;