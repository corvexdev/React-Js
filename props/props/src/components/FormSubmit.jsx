import React, { useState } from 'react'

function FormSubmit() {
    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [password, setPassowrd] = useState("");
    const [error, setError] = useState("");
    const handleSubmit = (event) => {
        console.log(event);
        event.preventDefault();
        if (password.length < 4) {
            setError("is to short")
            return
        }
        if (!password.includes("$")) {
            setError("$ is required")
            return
        }
       if (password[0] !== password[0].toUpperCase()) {
    setError("The first letter must be uppercase");
    return;
}
        if (name.trim() === "") {
            setError("Name is required")
            return
        }
          if (surname.trim() === "") {
            setError("surname is required")
            return
        }
        setError("");
        console.log(name);
        console.log(surname);
    }
  return (
      <div>
          <form onSubmit={handleSubmit}>
              <input type="text" value={name} onChange={(event) => { setName(event.target.value) }}
              />
               <input type="text" value={surname} onChange={(event) => { setSurname(event.target.value) }}
              />
               <input type="text" value={password} onChange={(event) => { setPassowrd(event.target.value) }}
              />
              <button type='submit'>Submit</button>
          </form>
          {error && <p style={{ color:"red" }}>{error}</p>}
          {error && <p style={{ color:"red" }}>{error}</p>}
    </div>
  )
}

export default FormSubmit