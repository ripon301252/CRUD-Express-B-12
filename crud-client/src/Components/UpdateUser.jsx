import React from 'react';
import { Link, useLoaderData } from 'react-router';

const UpdateUser = () => {
    const userData = useLoaderData()
    console.log( userData )

    const handleUpdateUser = (e)=>{
        e.preventDefault()
        const name = e.target.name.value;
        const email = e.target.email.value;
        console.log(name, email)
        const updateUser = {name, email}

        // send data to the server
        fetch(`http://localhost:3005/users/${userData._id}`, {
            method: 'PATCH',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updateUser)
        })
            .then(res => res.json())
            .then(data =>{
                console.log('after update', data)
                if(data.modifiedCount){
                    alert('User Info Updated')
                }
            })
    }

    return (
        <div>
            <h3>Edit a User</h3>
            <form onSubmit={handleUpdateUser}>
                <input type="text" name='name'  placeholder='Name' defaultValue={userData.name} />
                <br />
                <input type="email" name='email' placeholder='Email' defaultValue={userData.email} />
                <br />
                <input type="submit" value="Update User" />
            </form>
            <Link to={`/`}>Back</Link>
        </div>
    );
};

export default UpdateUser;