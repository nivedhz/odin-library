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
    readStat: "Not Read",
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
  gridItem.classList.add("book");
  gridItem.dataset.id = book.id;
  DOM.container.main.appendChild(gridItem);
  gridItem.innerHTML = `
          <div class="book-details">
            <h2 class="title">${book.title}</h2>
            <h4 class="author">- ${book.author}</h4>
          </div>
          <p class="page-no">
            <span class="pages__completed">${book.pagesCompleted}</span>/<span class="pages__whole"
              >${book.pagesTotal}</span
            >
          </p>
          <div class="book-btn">
            <div class="page-no-control">
              <button class="plus-btn">+</button
              ><button class="minus-btn">-</button>
            </div>
            <button class="toggle-read">${book.readStat}</button>
            <button class="remove-book">Remove Book</button>
          </div>
`;
}
