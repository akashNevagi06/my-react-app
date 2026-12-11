import React, { useRef } from "react";

function App() {

    const inputRef = useRef(null);

    const [count, setCount] = useState(0);

const countRef = useRef(0);

setCount(10);
countRef.current = 10;

    const handleFocus = () => {

        inputRef.current.focus();

    };

    return (

        <div>

            <input
                ref={inputRef}
                placeholder="Enter Name"
            />

            <button onClick={handleFocus}>
                Focus Input
            </button>

        </div>

    );

}

export default App;