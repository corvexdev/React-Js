import React from 'react'

function RenderListObjects() {
    const students = [{

          name: "filani",
          surename: "fisteku",
          age: 20,
          id:1
    },
     {
          name: "filani",
          surename: "fisteku",
          age: 20,
          id:2
     },
     {
          name: "filani",
          surename: "fisteku",
          age: 20,
          id:3
     },
     {
          name: "filani",
          surename: "fisteku",
          age: 20,
          id:4
      },
        
        ]
    return (
      
        <div>
            {
                students.map((student) => (
                    <div>
                        <p>{student.name}</p>
                        <p>{ student.surename}</p>
                        <p>{ student.age}</p>
                        <hr/>
                    </div>
                ))
            }
    </div>
  )
}

export default RenderListObjects;