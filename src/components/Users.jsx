import React, { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import UserCard from './UserCard'

function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [selectUser, setSelectedUser] = useState("")

    const handleSelect = useCallback((name) => {
        setSelectedUser(name)
    }, [])

    useEffect(() => {
        async function fetchUsers() {

            try {
                setLoading(true);
                const response = await axios.get('https://jsonplaceholder.typicode.com/users');
                console.log(response.data);
                setUsers(response.data)
            } catch (error) {
                setError(error.message)

            } finally {
                setLoading(false)
            }

        }
        fetchUsers();

    }, [])

    if (loading) {
        return <h2>Loading.....</h2>
    }
    if (error) {
        return <h2>{error}</h2>
    }


    return (
        <div>
            {selectUser && (


                <h2>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                        <legend className="fieldset-legend">Select Users</legend>
                        <p className="">selected user :{selectUser}</p>
                    </fieldset></h2>
            )}
            {users.map((user) => (
                <UserCard
                    key={user.id}
                    user={user}
                    onSelect={handleSelect}
                />

            ))}
        </div>
    );
}

export default Users;