import React from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { showFormattedDate } from "../utils";
import { deleteNote, archiveNote, unarchiveNote } from "../utils/network-data";
import { FiTrash2, FiArchive } from 'react-icons/fi';

function NoteDetail({ id, title, body, createdAt, archived }){
    const navigate = useNavigate();

    async function onDeleteHandler(id){
        await deleteNote(id);
        navigate('/')
    }

    async function onArchiveToggleHandler(id){
        if(archived){
            await unarchiveNote(id);
        }else{
            await archiveNote(id);
        }
        navigate('/')
    }

    return(
        <section className="detail-page">
            <h3 className="detail-page__title">{ title }</h3>
            <p className="detail-page__createdAt">{ showFormattedDate(createdAt) }</p>
            <div className="detail-page__body">{ body }</div>
            <div className="detail-page__action">
                <button className="action" type="button" title={archived ? 'Aktifkan' : 'Arsipkan'} onClick={() => onArchiveToggleHandler(id)}><FiArchive /></button>
                <button className="action" type="button" title="Hapus" onClick={() => onDeleteHandler(id)}><FiTrash2 /></button>
            </div>
        </section>
    )
}

NoteDetail.propTypes = {
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    archived: PropTypes.bool.isRequired,
}

export default NoteDetail;