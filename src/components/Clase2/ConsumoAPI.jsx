import { useEffect, useState } from "react"

const ConsumiAPI = () => {
    const [items, setItems] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(data => {
            //console.log(data);
            setTimeout(() => {
                setItems(data);
            }, 5000)
        })
    }, [])

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-4">
                    <ul>
                        {
                            items.map(item => (
                                <li key={item.id}>#{item.id} - {item.name} ({item.username})</li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default ConsumiAPI