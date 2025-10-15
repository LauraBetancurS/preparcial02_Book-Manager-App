import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import  BookList  from './pages/BookList';
import BookForm  from './pages/BookForm';
import  EditBookForm from './pages/EditBookForm';

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route index element={<BookList />} />
          <Route path="/books" element={<BookList />} />
          <Route path="/add" element={<BookForm />} />
          <Route path="/edit/:id" element={<EditBookForm />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
