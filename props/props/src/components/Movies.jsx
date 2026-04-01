import React from 'react'

function Movies({movieName, isAvbiable, paragraph, rateMovie }) {
  return (
     <div style={{
          border: "1px solid orange",
          borderRadius: "10px",
          padding: "20px",
          width: "250px"
      }}>
          <h3>{movieName}</h3>
          <p>{paragraph}</p>
          <p>{rateMovie}</p>
          <button>{isAvbiable ? "view" : "netflix" }</button>
      
    </div>
  )
}

export default Movies;