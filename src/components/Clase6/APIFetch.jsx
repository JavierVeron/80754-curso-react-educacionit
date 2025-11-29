import { useEffect, useState } from "react"
import PostsList from "./PostsList";
import Loading from "./Loading";

const APIFetch = () => {
    const [posts, setPosts] = useState([]);
    const [visible, setVisible] = useState(false);
    const url = "https://fakestoreapi.com/products/";

    useEffect(() => {
        // Api Fetch
        /* fetch(url)
        .then(response => response.json())
        .then(data => {
            setPosts(data);
            setVisible(true);
        }) */
        
        // Async / await
        (async function() {
            const response = await fetch(url);
            const data = await response.json();
            setPosts(data);
            setVisible(true);
        })();
    }, [])

    if (!visible) {
        return (
            <Loading />
        )
    }

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-8">
                    <h1>API Fetch</h1>
                    <PostsList posts={posts} />
                </div>
            </div>
        </div>
    )
}

export default APIFetch