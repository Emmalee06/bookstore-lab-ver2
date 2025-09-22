import Book from "./components/Book";
import AddButton from "./components/AddButton";
import booksData from "../data/books.json";
function App() {
    return (
        <div className="App">
            <header>
                <h1>📔Em's Book Catalogue</h1>
            </header>

            <main>
                <div className="books-container">
                    <AddButton />
                    {booksData.map((book) => (
                        <Book
                            key={book.isbn13}
                            title={book.title}
                            price={book.price}
                            image={book.image}
                            url={book.url}
                        />
                    ))}
                </div>
            </main>

            <footer>
                <p>&copy; Emmalee Dhaliwal, 2025</p>
            </footer>
        </div>
    );
}

export default App;
