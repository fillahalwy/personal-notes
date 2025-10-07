import React from "react";

function AddButton(){
    return (
        <div className="homepage__action">
            <button className="action" type="button">
                <Link to={"/notes/new"}>A<FiPlusCircle /></Link>
            </button>
        </div>
    )
}

export default AddButton;