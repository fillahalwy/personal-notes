import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { FiPlusCircle } from 'react-icons/fi';
import { getActiveNotes } from "../utils/network-data";
import { LocaleConsumer } from "../contexts/LocaleContext";
import SearchBar from "../components/SearchBar";
import NoteList from "../components/NoteList";

function HomePage(){
    const [searchParams, setSearchParams] = useSearchParams();
    const [notes, setNotes] = useState([]);
    const [keyword, setKeyword] = useState(() => {
        return searchParams.get('keyword') || ''
    })
    const [initializing, setInitializing] = useState(true);

    useEffect(() => {
        getActiveNotes().then(({data}) => {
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
            <LocaleConsumer>
                {({language}) => {
                    return <h2>{language === 'id' ? 'Catatan Aktif' : 'Active Note'}</h2>
                }}
            </LocaleConsumer>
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
        <section className="homepage">
            <LocaleConsumer>
                {({language}) => {
                    return <h2>{language === 'id' ? 'Catatan Aktif' : 'Active Note'}</h2>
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

export default HomePage;

// function HomePageWrapper(){
//     const [searchParams, setSearchParams] = useSearchParams();

//     const title = searchParams.get('title');

//     function changeSearchParams(keyword){
//         setSearchParams({title: keyword});
//     }

//     return <HomePage onSearch={changeSearchParams} activeKeyword={title}/>

// }

// class HomePage extends React.Component{
//     constructor(props){
//         super(props);

//         this.state = {
//             notes: props.activeKeyword ? searchNotes(props.activeKeyword) : getAllNotes(),
//         };
//     }

//     onSearch(keyword){
//         this.setState(() => {
//             return{
//                 notes: searchNotes(keyword)
//             };
//         })
//         this.props.onSearch(keyword)
//     }

//     render(){
//         return(
//             <section className="homepage">
//                 <h2>Catatan Aktif</h2>
//                 <SearchBar search={this.onSearch} defaultKeyword={this.props.activeKeyword} />
//                 <NoteList notes={this.state.notes} />
//                 <AddButton />
//             </section>
//         )
//     }


// }

// export default HomePage;