const BaseLayout = ({children, clases}) => {
    return (
        <div className={clases}>
            <div className="row">
                <div className="col">
                    {children}
                </div>
            </div>
        </div>
    )
}

export default BaseLayout