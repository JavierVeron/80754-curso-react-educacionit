import { useState } from "react"

const Contador = () => {
    const [counter, setCounter] = useState(0);

    const incrementar = () => {
        setCounter(counter + 1);
    }

    const decrementar = () => {
        setCounter(counter - 1);
    }

    const resetear = () => {
        setCounter(0);
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1>Contador</h1>
                    <div className="btn-group" role="group" aria-label="Basic outlined example">
                        <button type="button" className="btn btn-outline-primary" onClick={decrementar}>-</button>
                        <button type="button" className="btn btn-outline-primary">{counter}</button>
                        <button type="button" className="btn btn-outline-primary" onClick={incrementar}>+</button>
                        <button type="button" className="btn btn-outline-primary" onClick={resetear}>Reset</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contador