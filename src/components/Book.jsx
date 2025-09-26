import data from "../../books.json";

function Book({ book }) {
  function handleDelete(e) {
    e.currentTarget.closest(".bookDetails").remove();
  }

  function handleClick(e) {
    e.currentTarget.classList.toggle("bookClicked");
  }

  return (
    <div className="bookDetails"  onClick={handleClick}>
      <button className="deleteButton" onClick={handleDelete}>Delete</button>
      <div className="imageContainer">
        <img src={book.image} alt={book.title} />
      </div>
      <h3 className="title">{book.title}</h3>
      <p className="price">{book.price}</p>
      <button
        className="viewDetailsButton"
        onClick={() => window.open(book.url, "_blank")}
      >
        View Details
      </button>
    </div>
  );
}

function BookList() {
  return (
    <div className="bookList">
      {data.map((book, index) => (
        <Book key={book.isbn13 || index} book={book} />
      ))}
    </div>
  );
}

export { BookList, Book };
