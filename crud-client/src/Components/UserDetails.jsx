import React from 'react';
import { Link, useLoaderData } from 'react-router';


const UserDetails = () => {
    const user = useLoaderData()
    console.log(user)
    return (
        <div>
            <h3>User Details</h3>
            <p><strong>Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <Link to={`/`}>Back</Link>
        </div>
    );
};

export default UserDetails;





