import React from "react";

function WelcomeComponent({ isloggedIn }) {
    if (isloggedIn) {
        return <h1>Welcome Back</h1>
    } else {
        return <h1>Please log in</h1>
    }
}

export default WelcomeComponent