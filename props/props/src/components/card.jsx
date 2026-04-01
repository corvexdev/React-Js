function Cards({ title, description, price, discount }) {
    return (
        <div className="card">
            <div className="card__image">{title?.charAt(0)}</div>
            <div className="card__body">
                <h3 className="card__title">{title}</h3>
                <p className="card__desc">{description}</p>
                <div className="card__footer">
                    <div className="price">
                        <span className="price__amount">${price}</span>
                        {discount !== undefined && (
                            <span className="price__discount">{discount}%</span>
                        )}
                    </div>
                    <button className="btn">Buy</button>
                </div>
            </div>
        </div>
    )
}

export default Cards;