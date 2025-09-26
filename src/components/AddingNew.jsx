function AddingNew() {
  function handleClick(e) {
    e.target.querySelector("dialog").showModal();
  }

  function handleClose() {
    const dialog = document.getElementById("addBookDialog");
    dialog.close();
  }

  return (
    <div className="newContainer" onClick={(e) => handleClick(e)}>
      <dialog id="addBookDialog">
        <p className="formLabel">Add New Book</p>
        <form id="addBookForm">
          <div className="formControls">
            <label>
              Title:
              <input type="text" name="title" placeholder="Title" />
            </label>
          </div>
          <div className="formControls">
            <label>
              Author:
              <input type="text" name="author" placeholder="Author" />
            </label>
          </div>
          <div className="formControls">
            <label>
              Publisher:
              <input type="text" name="publisher" placeholder="Publisher" />
            </label>
          </div>
          <div className="formControls">
            <label>
              Publication Year:
              <input type="number" name="year" />
            </label>
          </div>
          <div className="formControls">
            <label>
              Language:
              <input type="text" name="language" placeholder="Language" />
            </label>
          </div>
          <div className="formControls">
            <label>
              Pages:
              <input type="number" name="pages" />
            </label>
          </div>
          <div className="formButtons">
            <button className="addBookButton" type="button">
              Add Book
            </button>
            <button className="closeButton" type="button" onClick={handleClose}>
              Close
            </button>
          </div>
        </form>
      </dialog>

      <h3>+ Add Book</h3>
    </div>
  );
}

export default AddingNew;
