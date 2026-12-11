
import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Header() {

    const user = useContext(UserContext);

    return (

        <div>

            <h2>Header Component</h2>

            <h3>Welcome {user.name}</h3>

        </div>

    );

}

export default Header;
