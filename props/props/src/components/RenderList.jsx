import React from 'react'

function RenderList() {
    const states = ["Kosovo", "Albania", "Germany"];
    return (
        <div>
            <ul>
                {
                    states.map(state => (
                        <li>
                            {state}
                        </li>
                    ))
                }
            </ul>
        </div>
    );
}

export default RenderList;