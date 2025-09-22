function Book({ title, price, image, url }) {
    return (
        <div className="book">
            <img src={image} alt={title} />
            <h3 className="book-title">{title}</h3>
            <p className="book-price">{price}</p>
            <a
                href={url}
                className="book-link"
                target="_blank"
                rel="noopener noreferrer"
            >
                <span>Learn more</span>
            </a>
        </div>
    );
}
export default Book;
