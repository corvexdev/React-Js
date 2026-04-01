import React from "react";

function StatusMessage({ isOnline }) {
    return (
        <div>
            {isOnline ? <p>user is online</p> : <p>user is offline</p>}
        </div>
    )
}

export default StatusMessage;