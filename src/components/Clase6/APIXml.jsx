import { useEffect, useState } from "react"
import PostsList from "./PostsList";
import Loading from "./Loading";

const APIXml = () => {
    const [posts, setPosts] = useState([]);
    const [visible, setVisible] = useState(false);
    const url = "https://fakestoreapi.com/products/";

    useEffect(() => {
        const xhr = new XMLHttpRequest();
        xhr.responseType = "json";
        xhr.open("GET", url);
        xhr.send();
        xhr.addEventListener("load", () => {
            setPosts(xhr.response);
            setVisible(true);
        })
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
                    <h1>API XmlHttpRequest</h1>
                    <PostsList posts={posts} />
                </div>
            </div>
        </div>
    )
}

export default APIXml