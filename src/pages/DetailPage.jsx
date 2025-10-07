import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getNote } from "../utils/network-data";
import NoteDetail from "../components/NoteDetail";

function DetailPage(){
    const {id} = useParams();
    const [note, setNote] = useState(null);
    const [initializing, setInitializing] = useState(true);

    useEffect(() => {
        async function fetchNote(){
            const { data } = await getNote(id);
            setNote(data);
            setInitializing(false);
        }
        fetchNote();
    }, [id]);
    
    if(initializing){
        return <p>Loading detail...</p>
    }

    if(note === null){
        return <p>Note is not found!</p>
    }

    return(
        <NoteDetail {...note} />
    )
}

export default DetailPage;

// function DetailPageWrapper(){
//     const {id} = useParams();
//     return <DetailPage id={id} />
// }

// class DetailPage extends React.Component {
//     constructor(props){
//         super(props);
//         this.state = {
//             note: getNote(props.id)
//         };
//     }

//     render(){
//         if(this.state.note === null){
//             return <p>Note is not found!</p>
//         }
//         return(
//             <NoteDetail {...this.state.note} />
//         )
//     }
// }

// export default DetailPageWrapper;

