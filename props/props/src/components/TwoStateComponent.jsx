import React, { useState } from "react";

function TwoStateComponent() {
    const [liked, setLiked] = useState(false);
    const [likedCount, setLikedCount] = useState(0);

    function handleClick() {
        if (!liked) {
            setLiked(true);
            setLikedCount(likedCount + 1)
        } else {
            setLiked(false);
            setLikedCount(likedCount - 1);
        }
    }

    return (
        <div style={{ textAlign: 'center', padding: '40px' }}>
            <button
                style={{ background: liked ? "red" : "orange", }}
                onClick={handleClick}
            >
                {liked ? 'liked' : 'like'}
            </button>
            <p>{likedCount }people </p>

        </div>
    )
}

export default TwoStateComponent;