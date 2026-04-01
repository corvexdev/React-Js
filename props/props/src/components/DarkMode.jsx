
import React, { useState } from "react";
function DarkMode() {
    const [isLightMode, setIsLightMode] = useState(false);
    function handleClick() {
        if (
            !isLightMode
        ) {
            setIsLightMode(true)
        } else {
            setIsLightMode(false)
        }
    }
    return (
        <div style={{ textAlign: 'center', padding: '40px', background: isLightMode ? "black" : "white", }}>
            <button
                
                onClick={handleClick}
            >
                {isLightMode ? 'black' : 'white'}
            </button>
        </div>

    )
}

export default DarkMode;