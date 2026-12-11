
import React, { useMemo, useState } from "react";

function App() {

    const [count, setCount] = useState(0);
    const [price, setPrice] = useState(100);

    const total = useMemo(() => {

        console.log("i am into development ",price);
         console.log("i have added the feature stucent component");
         console.log("updated")

        return price * 2;

    }, [price]);

    return (
        <div>

            <h2>useMemo Example</h2>

            <h3>Count: {count}</h3>

            <button onClick={() => setCount(count + 1)}>
                Increment Count
            </button>

            <hr />

            <h3>Total Price: {total}</h3>

            <button onClick={() => setPrice(price + 100)}>
                Increase Price
            </button>

        </div>
    );
}

export default App;
