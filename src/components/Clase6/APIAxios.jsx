import { useEffect, useState } from "react"
import PostsList from "./PostsList";
import Loading from "./Loading";
import APIClient from "./APIClient";

const APIAxios = () => {
    const [posts, setPosts] = useState([]);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        (async function() {
            const response = await APIClient.get("/products");
            setPosts(response.data);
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
                    <h1>API Axios</h1>
                    <PostsList posts={posts} />
                </div>
            </div>
        </div>
    )
}

export default APIAxios