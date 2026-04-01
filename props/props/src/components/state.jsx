import { useState } from "react";


function State() {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("");
    const [show, setShow] = useState(true);
    const [users, setUsers] = useState([
        { id: 1, firstName: "Egzon", role: "instructor" },
        { id: 2, firstName: "Endrit", role: "student" },
        { id: 3, firstName: "Leon", role: "student" },
        { id: 4, firstName: "Leotrim", role: "student" },
    ])

    return (
        <div>

            <button onClick={() => setCount(count + 1)}>
                increase
            </button>
            <h1>{count}</h1>
            <input type="text"
                onChange={(event) => setName(event.target.value)}
            />
            <h1>{name}</h1>
            <div>{show && <p>This is hidden</p>}
            </div>
            <div>
                {console.log(users)}
                {users.map(user => (
                    <p key={user.id}>{user.firstName} {user.role}</p>
                ))}
            </div>
        </div>


    )
}

export default State