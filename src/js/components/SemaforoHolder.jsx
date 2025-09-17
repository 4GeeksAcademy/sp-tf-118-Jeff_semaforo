
import React, { useState } from "react";
import Light from "./SemaforoLight"; //

const SemaforoHolder = () => {
    const [select, setSelect] = useState()
    const [showPurple, setShowPurple] = useState(false);
    const handleClick = (color) => {
        setSelect(color)
    }

     const togglePurple = () => {
        setShowPurple(!showPurple);

        // Si se está ocultando y purple estaba activo, apagar la luz
        if (showPurple && select === "purple") {
            setSelect("");
        }
    };


    return (
        <div className="bg-dark justify-content-center">

             <button className="btn btn-secondary mb-3" onClick={togglePurple}>
                {showPurple ? "Quitar Purple" : "Agregar Purple"}
            </button>

            <div className="p-1" onClick={() => handleClick("danger")} >
                <Light color={"danger"} active={select} />
            </div>
            <div className="p-1" onClick={() => handleClick("warning")} >
                <Light color={"warning"} active={select} />
            </div>
            <div className="p-1" onClick={() => handleClick("success")} >
                <Light color={"success"} active={select} />
            </div>{showPurple && (
                    <div className="p-1" onClick={() => handleClick("purple")}>
                        <Light color="purple" active={select} />
                    </div>
                )}
        </div>
    )
}

export default SemaforoHolder;