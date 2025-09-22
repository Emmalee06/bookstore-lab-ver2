function Book({ title, author, image, storeLink }) {
    return (
        <div className="book">
            <img src={image} alt={title} />
            <p>by</p>
            <p>{author}</p>
            <a href={storeLink} className="book-link">
                <button>Learn more</button>
            </a>
        </div>
    );
}
export default Book;
