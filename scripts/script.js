const DOM = {
  button: {
    addBookSubmit: document.getElementById("add-book__submit"),
    newBookBtn: document.getElementById("new-book-btn"),
  },
  display: {
    totalBooks: document.getElementById("stats__total-books"),
    totalPages: document.getElementById("stats__total-pages"),
    pagesLeft: document.getElementById("stats__pages-left"),
    pagesCompleted: document.getElementById("stats__pages-completed"),
  },
  container: {
    form: document.getElementById("form-modal"),
    main: document.getElementById("main"),
  },
};
const state = {
  books: [],
};
function addBook(author, title, pagesCompleted, pagesTotal) {
  const Book = {
    id: crypto.randomUUID(),
    author,
    title,
    pagesCompleted,
    pagesTotal,
  };
  state.books.push(Book);
  updateStats();
  renderUI(Book);
}

function updateStats() {
  DOM.display.totalBooks.textContent = state.books.length;
  let totalPages = 0;
  let pagesCompleted = 0;
  state.books.forEach((book) => {
    totalPages += book.pagesTotal;
    pagesCompleted += book.pagesCompleted;
  });
  DOM.display.totalPages.textContent = totalPages;
  DOM.display.pagesCompleted.textContent = pagesCompleted;
  DOM.display.pagesLeft.textContent = totalPages - pagesCompleted;
}

function renderUI(book) {
  const gridItem = document.createElement("div");
  const bookDetails = document.createElement("div");
  const titleUI = document.createElement("h2");
  const authorUI = document.createElement("h4");
  const pageNoStat = document.createElement("p");
  const pagesCompletedUI = document.createElement("span");
  const pagesTotalUI = document.createElement("span");
  const bookBtn = document.createElement("div");
  const pageNoControl = document.createElement("div");
  const plusBtn = document.createElement("button");
  const minusBtn = document.createElement("button");
  const toggleRead = document.createElement("button");
  const removeBook = document.createElement("button");

  gridItem.classList.add("book");
  bookDetails.classList.add("book-details");
  titleUI.classList.add("title");
  authorUI.classList.add("author");
  pageNoStat.classList.add("page-no");
  pagesCompletedUI.classList.add("pages__completed");
  pagesTotalUI.classList.add("pages__whole");
  bookBtn.classList.add("book-btn");
  pageNoControl.classList.add("page-no-control");
  plusBtn.classList.add("plus-btn");
  minusBtn.classList.add("minus-btn");
  toggleRead.classList.add("toggle-read");
  removeBook.classList.add("remove-book");

  titleUI.textContent = book.title;
  authorUI.textContent = book.author;
  pagesCompletedUI.textContent = `${book.pagesCompleted} / `;
  pagesTotalUI.textContent = book.pagesTotal;
  plusBtn.textContent = "+";
  minusBtn.textContent = "-";
  toggleRead.textContent = "Read";
  removeBook.textContent = "Remove Book";

  DOM.container.main.appendChild(gridItem);
  gridItem.appendChild(bookDetails);
  gridItem.appendChild(pageNoStat);
  gridItem.appendChild(bookBtn);
  bookDetails.appendChild(titleUI);
  bookDetails.appendChild(authorUI);
  pageNoStat.appendChild(pagesCompletedUI);
  pageNoStat.appendChild(pagesTotalUI);
  bookBtn.appendChild(pageNoControl);
  bookBtn.appendChild(toggleRead);
  bookBtn.appendChild(removeBook);
  pageNoControl.appendChild(plusBtn);
  pageNoControl.appendChild(minusBtn);
}
addBook("author", "title", 40, 60);
addBook("author", "title", 40, 60);
addBook("author", "title", 40, 60);
addBook("author", "title", 40, 60);
addBook("author", "title", 40, 60);
addBook("author", "title", 40, 60);
addBook("author", "title", 40, 60);
