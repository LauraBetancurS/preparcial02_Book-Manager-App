import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Book } from "../../types/book";


type BooksState = {
  books: Book[];
};

const initialState: BooksState = {
  books: [],
};

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    setBooks: (state, action: PayloadAction<Book[]>) => {
      state.books = action.payload;
    },
    addBook: (state, action: PayloadAction<Book>) => {
      state.books.push(action.payload);
    },
    deleteBook: (state, action: PayloadAction<string>) => {
      state.books = state.books.filter((b) => b.id !== action.payload);
    },
    editBook: (state, action: PayloadAction<Book>) => {
      const index = state.books.findIndex((b) => b.id === action.payload.id);
      if (index !== -1) state.books[index] = action.payload;
    },
  },
});

export const { setBooks, addBook, deleteBook, editBook } = booksSlice.actions;
export default booksSlice.reducer;