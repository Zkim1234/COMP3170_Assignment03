import Header from "./Header";
import Footer from "./Footer";
import AddingNew from "./components/AddingNew.jsx";
import { BookList } from "./components/Book.jsx";

function App() {
  return (
    <div className="appContainer">
      <Header />
      <main className="section">
        <AddingNew />
        <div className="bookContainer">
          <BookList />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
