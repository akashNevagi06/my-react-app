
import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Profile() {

    const user = useContext(UserContext);

    return (

        <div>

            <h2>Profile Component</h2>

            <p>Name: {user.name}</p>

            <p>Email: {user.email}</p>

            <p>Role: {user.role}</p>

        </div>

    );

}

export default Profile;
