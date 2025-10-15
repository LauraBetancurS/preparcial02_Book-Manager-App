import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../redux/store";
import { editBook } from "../redux/slices/bookSlice";
import { useState } from "react";
import { Book } from "../types/book";

const EditBookForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const book = useSelector((state: RootState) =>
    state.books.books.find((b) => b.id === id)
  );

  const [title, setTitle] = useState(book?.title || "");
  const [author, setAuthor] = useState(book?.author || "");
  const [year, setYear] = useState<number>(book?.year || 0);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!id) return;

    const updatedBook: Book = {
      id,
      title,
      author,
      year,
    };

    dispatch(editBook(updatedBook));
    navigate("/books");
  };

  return (
    <div>
      <h1>Edit Book</h1>
      <form onSubmit={handleSubmit}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
        <input value={author} onChange={(e) => setAuthor(e.target.value)} />
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
        />
        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default EditBookForm;
