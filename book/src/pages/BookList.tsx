import { useEffect } from "react";
import type { RootState } from "../redux/store";
import { useDispatch, useSelector } from "react-redux";
import { setBooks, deleteBook } from "../redux/slices/bookSlice";
import { useNavigate } from "react-router-dom";
import type { Book } from "../types/book";

const BookList = () => {
  const dispatch = useDispatch();
  const books = useSelector((state: RootState) => state.books.books);
  const navigate = useNavigate();

  useEffect(() => {
    // Solo traer los libros la primera vez (evita borrar los agregados)
    if (books.length === 0) {
      const getBooks = async () => {
        try {
          const res = await fetch("https://openlibrary.org/search.json?q=King");
          const data = await res.json();

          const cleanBooks: Book[] = data.docs.slice(0, 10).map((book: any) => ({
            id: String(book.key).replace("/works/", ""), // limpia el prefijo
            title: book.title ?? "Untitled",
            author: book.author_name?.[0] ?? "Unknown",
            year: book.first_publish_year ?? 0,
          }));

          dispatch(setBooks(cleanBooks));
        } catch (error) {
          console.error("Error al obtener los libros:", error);
        }
      };

      getBooks();
    }
  }, [dispatch, books.length]);

  const handleDelete = (id: string) => {
    dispatch(deleteBook(id));
  };

  const handleEdit = (id: string) => {
    navigate(`/edit/${id}`);
  };

  const handleAdd = () => {
    navigate("/add");
  };

  return (
    <>
      <h1>Lista de libros</h1>
            <button onClick={handleAdd}>Agregar libro</button>

      {books.length === 0 ? (
        <p>Cargando libros...</p>
      ) : (
        books.map((book) => (
          <div key={book.id}>
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <p>{book.year}</p>
            
            <button onClick={() => handleEdit(book.id)}>Editar</button>
            <button onClick={() => handleDelete(book.id)}>Eliminar</button>
          </div>
        ))
      )}


    </>
  );
};

export default BookList;
