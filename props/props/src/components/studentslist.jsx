function StudentList() {
    const students = [
        { "id": 1, "name": "Ardit Krasniqi", "age": 20, "city": "Prishtinë", "status":true },
        { "id": 2, "name": "Elira Hoxha", "age": 22, "city": "Tiranë", "status": true },
        { "id": 3, "name": "Besnik Berisha", "age": 21, "city": "Pejë", "status": true },
        { "id": 4, "name": "Drita Gashi", "age": 19, "city": "Gjilan", "status": true },
        { "id": 5, "name": "Luan Kelmendi", "age": 23, "city": "Prizren", "status":true },
        { "id": 6, "name": "Valbona Shala", "age": 20, "city": "Mitrovicë", "status":true },
        { "id": 7, "name": "Gentian Morina", "age": 24, "city": "Ferizaj", "status":true },
        { "id": 8, "name": "Arta Dervishi", "age": 21, "city": "Gjakovë", "status":true },
        { "id": 9, "name": "Flamur Thaçi", "age": 22, "city": "Vlorë", "status": false },
        { "id": 10, "name": "Teuta Islami", "age": 20, "city": "Shkodër", "status":false }
    ]
    const activeStudents = students.filter(student => student.status);
    const topStudents = students.filter(student => student.age >  20);
    return (
        <div> 
        <ul>
            {topStudents.map((student) =>
                <li>{student.name}</li>
            )}    
        </ul>
              <ul>
            {activeStudents.map((student) =>
                <li>{student.name}</li>
            )}    
        </ul>
     </div>
    )
}

export default StudentList;