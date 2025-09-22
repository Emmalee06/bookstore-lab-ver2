function Book({ title, author, image, storeLink }) {
    return (
        <div className="book">
            <img src={image} alt={title} />
            <p>by</p>
            <p>{author}</p>
            <a href={storeLink} className="learn-more">
                <span>Learn more</span>
            </a>
        </div>
    );
}
export default Book;

/* CSS */
.book {
  border: 1px solid #ccc;
  padding: 1rem;
  margin: 1rem;
  border-radius: 8px;
  position: relative;
  padding-bottom: 2.5rem; /* Add space for the learn more span */
}

.learn-more {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #007bff;
  color: white;
  padding: 0.5rem;
  text-align: center;
  border-bottom-left-radius: 8px;
  border-bottom-right-radius: 8px;
  cursor: pointer;
}
