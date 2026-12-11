
import React, { createContext } from "react";

export const UserContext = createContext();

function UserProvider({ children }) {

    const user = {
        name: "Akash",
        email: "akash@gmail.com",
        role: "Admin"
    };

    return (

        <UserContext.Provider value={user}>

            {children}

        </UserContext.Provider>

    );

}

export default UserProvider;
