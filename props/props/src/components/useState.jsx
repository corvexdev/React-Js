import React, { useState } from "react";

function UseStateComponent() {
    const [count, setCount] = useState(0);
    const [isOn, setIsOn] = useState(true);
    const [countDisable, setCountDisable] = useState(0);
    return (
        <div>
            <button onClick={() => setCountDisable(countDisable + 1)} disabled={countDisable >= 10}>
                Click me
            </button>
            <p>Clicks: {countDisable}</p>
            {countDisable >= 10 && <p>Button is disabled</p>}

            <button onClick={() => setCount(count + 1)}>
               
            </button>
            
            <button onClick={() => setCount(count - 1)}></button>
            <button onClick={() => setCount(0)}></button>
            <p>{count}</p>
            <button onClick={() => setIsOn(!isOn)}>
                {isOn ? "ON" : "OFF"}
            </button>
            {
                isOn && <p>hide me</p>
            }
                { count > 10 && (
                    <p style={{ color: count > 20 ? 'black' : 'red' }}>
                        you reach maximum {count}
                    </p>
                )}

         

        </div>
       
       
    )
}

export default UseStateComponent;