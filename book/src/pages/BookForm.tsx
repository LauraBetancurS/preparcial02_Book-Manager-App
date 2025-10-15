import { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook } from "../redux/slices/bookSlice";
import { useNavigate } from "react-router-dom";
import { AppDispatch } from "../redux/store";
import { Book } from "../types/book";

const BookForm: React.FC = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState<number | undefined>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newBook: Book = {
      id: Date.now().toString(),
      title,
      author,
      year: year || 0,
    };

    dispatch(addBook(newBook));
    navigate("/books");
  };

  return (
    <div>
      <h1>Add Book</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <input
          placeholder="Year"
          type="number"
          value={year ?? ""}
          onChange={(e) => setYear(Number(e.target.value))}
        />
        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default BookForm;
