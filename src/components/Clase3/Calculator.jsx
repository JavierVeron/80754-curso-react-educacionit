import { useState } from "react"
import CurrencyField from "./CurrencyField"

const Calculator = () => {
    const [valor, setValor] = useState(100);
    const [divisa, setDivisa] = useState("USD");
    const cambio = 1500;

    const handleUSDChange = (value) => {
        setDivisa("USD");
        setValor(value); //1000
    }

    const handleARSChange = (value) => {
        setDivisa("ARS");
        setValor(value); //20.000
    }

    const valorUSD = divisa === "ARS" ? valor / cambio : valor;
    const valorARS = divisa === "USD" ? valor * cambio : valor;

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-4 offset-md-4">
                    <h1>Uplifting</h1>
                    <CurrencyField divisa={"USD"} value={valorUSD} onChange={handleUSDChange} />
                    <CurrencyField divisa={"ARS"} value={valorARS} onChange={handleARSChange} />
                </div>
            </div>
        </div>
    )
}

export default Calculator