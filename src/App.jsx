
import UserProvider from "./context/UserContext";

import Header from "./component/Header";

import Profile from "./component/Profile";

import LoginForm from "./component/LoginForm";

import Counter from "./component/Counter";

import EvenNumbers from "./component/EvenNumbers";
import React from "react";


function App() {

    return (

        <UserProvider>

            <div>

                <h1>React useContext Example</h1>
                <h2>adding one more commit 123</h2>
{/* 
                <Header />

                <Profile /> */}
               {/* < LoginForm/> */}
               {/* <Counter/> */}
               <EvenNumbers/>

            </div>

        </UserProvider>

    );

}

export default App;
