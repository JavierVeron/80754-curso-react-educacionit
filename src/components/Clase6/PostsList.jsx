const PostsList = ({posts}) => {
    return (
        <>
            {
                posts.map(item => (
                    <div key={item.id} className="card mb-3">
                        <div className="row g-0">
                            <div className="col-md-3">
                                <img src={item.image} className="img-fluid rounded-start" alt={item.title} />
                            </div>
                            <div className="col-md-9">
                                <div className="card-body">
                                    <h5 className="card-title">{item.title}</h5>
                                    <p className="card-text">{item.rating.rate} / 5</p>
                                    <p className="card-text">{item.description}</p>
                                    <p className="card-text"><b>${item.price}</b></p>
                                    <p className="card-text"><button className="btn btn-primary">Details</button></p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))
            }
        </>
    )
}

export default PostsList