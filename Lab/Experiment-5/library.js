// PBL Activity: Library Book Management

const libraryBooks = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", available: true },
  { id: 2, title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", available: true },
  { id: 3, title: "You Don't Know JS", author: "Kyle Simpson", available: false }
];

function addBook(title, author, available = true) {
  const newBook = {
    id: libraryBooks.length + 1,
    title,
    author,
    available
  };
  libraryBooks.push(newBook);
  return newBook;
}

function findBook(query) {
  const normalized = query.trim().toLowerCase();
  return libraryBooks.filter(
    (book) =>
      book.title.toLowerCase().includes(normalized) ||
      book.author.toLowerCase().includes(normalized)
  );
}

console.log("=== Experiment 05: PBL Library Book Management ===");
const added = addBook("Node.js Design Patterns", "Mario Casciaro");
console.log("Added Book:", added);
console.log("Search for 'Clean':", findBook("Clean"));
console.log("Total Books in Library:", libraryBooks.length);
console.table(libraryBooks);
