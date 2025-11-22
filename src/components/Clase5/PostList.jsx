const WithPost = (BaseComponent) => {
    const posts = [
        {id:1, nombre:"Coca Cola", precio:3500},
        {id:2, nombre:"Coca Cola Zero", precio:3400},
        {id:3, nombre:"Pepsi", precio:3400},
        {id:4, nombre:"Pepsi Max", precio:3300}
    ]
    const misTextos = "Curso de JavaScript"
    const misClases =  "text-white fw-bold bg-dark p-5"

    //return (props) => <BaseComponent posts={posts} {...props} />
    return (props) => <BaseComponent clases={misClases} texto={misTextos} />
}

const PostList = ({posts}) => {
    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-4">
                    <ul className="list-group">
                        {
                            posts.map(item => (
                                <li key={item.id} className="list-group-item"><b>{item.nombre}</b> ${item.precio}</li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}

const textoOscuro = ({clases, texto}) => {
    return (
        <>
            <p className={clases}>{texto}</p>
        </>
    )
}

const mostrarTexto = ({texto}) => {
    return (
        <>
            <p>{texto}</p>
        </>
    )
}

export default WithPost(textoOscuro)