
const users = [
    {
        name: "Asghar",
        age: 16,
        gander: "M",
        rollnumber: 432511,
        education: "Matric"
    },
    {
        name: "Usman",
        age: 17,
        gander: "M",
        rollnumber: 432512,
        education: "Matric"
    },
    {
        name: "Ayan",
        age: 18,
        gander: "M",
        rollnumber: 432513,
        education: "Intermediate"
    },
    {
        name: "Aysha",
        age: 16,
        gander: "F",
        rollnumber: 432514,
        education: "Matric"
    },
    {
        name: "Zara",
        age: 18,
        gander: "F",
        rollnumber: 432515,
        education: "Intermediate"
    },
]
const Table = () => {
    return (
        <div className="main">
            <table>
                {!users.length ? <>
                    <h1>User not Exist</h1>
                </> : <>
                    <thead>
                        <tr>
                            <th>Rollnumber</th>
                            <th>Name</th>
                            <th>Education</th>
                            <th>Gander</th>
                            <th>Age</th>
                            
                            
                        </tr>

                    </thead>
                    {
                        users.map((user) => (
                            <tbody key={user.rollnumber}>
                                <tr>
                                    <td>{user.rollnumber}</td>
                                    <td>{user.name}</td>
                                    <td>{user.education}</td>
                                    <td>{user.gander}</td>
                                    <td>{user.age}</td>
                                    
                                    
                                </tr>
                            </tbody>
                        ))
                    }
                </>}


            </table>
        </div>


    )
}

export default Table