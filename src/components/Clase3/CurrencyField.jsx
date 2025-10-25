const CurrencyField = ({divisa, value, onChange}) => {
    return (
        <div className="mb-3">
            <label className="form-label">{divisa.toUpperCase()}</label>
            <input type="text" className="form-control" value={value} onInput={(e) => {onChange(e.target.value)}} />
        </div>
    )
}

export default CurrencyField