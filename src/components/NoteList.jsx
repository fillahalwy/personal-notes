import React from "react";
import PropTypes from "prop-types";
import NoteItem from "./NoteItem";

function NoteList({notes}){
    if(!notes.length){
        return (
            <section className="notes-list-empty">
                <p className="notes-list__empty">Tidak ada catatan!</p>
            </section>
        )
    }

    return (
        <section className="notes-list">
            {
                notes.map((note) => (
                    <NoteItem 
                        key={note.id}
                        id={note.id}
                        {...note}
                    />
                ))
            }
        </section>
    )
}

NoteList.propTypes = {
    notes: PropTypes.arrayOf(PropTypes.object).isRequired,
}

export default NoteList;