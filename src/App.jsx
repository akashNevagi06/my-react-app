
import UserProvider from "./context/UserContext";

import Header from "./component/Header";

import Profile from "./component/Profile";

import LoginForm from "./component/LoginForm";

import Counter from "./component/Counter";

import EvenNumbers from "./component/EvenNumbers";


function App() {

    return (

        <UserProvider>

            <div>

                <h1>React useContext Example 123</h1>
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
