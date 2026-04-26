const DOM = {
  button: {
    newBookBtn: document.getElementById("new-book-btn"),
    closeFormBtn: document.getElementById("close-form"),
  },
  display: {
    totalBooks: document.getElementById("stats__total-books"),
    totalPages: document.getElementById("stats__total-pages"),
    pagesLeft: document.getElementById("stats__pages-left"),
    pagesCompleted: document.getElementById("stats__pages-completed"),
  },
  container: {
    formModal: document.getElementById("form-modal"),
    form: document.querySelector(".form"),
    main: document.getElementById("main"),
  },
};

class Book {
  constructor(author, title, pagesTotal, pagesCompleted) {
    this.id = crypto.randomUUID();
    this.author = author;
    this.title = title;
    this.pagesTotal = pagesTotal;
    this.pagesCompleted = pagesCompleted;
    this.readStat = "Not Read";
  }
  toggleRead() {
    this.readStat = this.readStat === "Not Read" ? "Read" : "Not Read";
  }
  incrementPages() {
    this.pagesCompleted++;
  }
  decrementPages() {
    this.pagesCompleted--;
  }
}

class Library {
  constructor() {
    this.books = [];
  }
  addBook(book) {
    this.books.push(book);
  }
  removeBook(id) {
    this.books = this.books.filter((book) => book.id !== id);
  }
  getBook(id) {
    return this.books.find((book) => book.id === id);
  }

  getStats() {
    let pagesTotal = 0;
    let pagesCompleted = 0;
    this.books.forEach((book) => {
      pagesTotal += book.pagesTotal;
      pagesCompleted += book.pagesCompleted;
    });

    return {
      totalBooks: this.books.length,
      pagesTotal,
      pagesCompleted,
      pagesLeft: pagesTotal - pagesCompleted,
    };
  }
}

class UI {
  constructor(DOM) {
    this.DOM = DOM;
  }

  renderBook(book) {
    const gridItem = document.createElement("div");
    gridItem.classList.add("book");
    gridItem.dataset.id = book.id;

    gridItem.innerHTML = `
      <div class="book-details">
        <h2 class="title">${book.title}</h2>
        <h4 class="author">- ${book.author}</h4>
      </div>
      <p class="page-no">
        <span class="pages__completed">${book.pagesCompleted}</span>/
        <span class="pages__whole">${book.pagesTotal}</span>
      </p>
      <div class="book-btn">
        <div class="page-no-control">
          <button class="plus-btn">+</button>
          <button class="minus-btn">-</button>
        </div>
        <button class="toggle-read">${book.readStat}</button>
        <button class="remove-book">Remove Book</button>
      </div>
    `;

    this.DOM.container.main.appendChild(gridItem);
  }

  updateBook(book, bookEl) {
    bookEl.querySelector(".pages__completed").textContent = book.pagesCompleted;
    bookEl.querySelector(".toggle-read").textContent = book.readStat;
  }

  renderAll(books) {
    this.DOM.container.main.replaceChildren();
    books.forEach((book) => this.renderBook(book));
  }

  updateStats(stats) {
    this.DOM.display.totalBooks.textContent = stats.totalBooks;
    this.DOM.display.totalPages.textContent = stats.totalPages;
    this.DOM.display.pagesCompleted.textContent = stats.pagesCompleted;
    this.DOM.display.pagesLeft.textContent = stats.pagesLeft;
  }
}

class App {
  constructor(DOM) {
    this.DOM = DOM;
    this.library = new Library();
    this.ui = new UI(DOM);

    this.initEvents();
  }

  initEvents() {
    this.DOM.container.main.addEventListener("click", (e) =>
      this.handleBookActions(e),
    );

    this.DOM.button.newBookBtn.addEventListener("click", () => {
      this.DOM.container.formModal.classList.remove("hidden");
    });

    this.DOM.button.closeFormBtn.addEventListener("click", () => {
      this.DOM.container.formModal.classList.add("hidden");
    });

    this.DOM.container.form.addEventListener("submit", (e) => {
      e.preventDefault();
      this.handleFormSubmit();
    });
  }

  handleFormSubmit() {
    const data = new FormData(this.DOM.container.form);
    const values = Object.fromEntries(data.entries());

    const book = new Book(
      values.author,
      values.title,
      Number(values.pagesCompleted),
      Number(values.totalPages),
    );

    this.library.addBook(book);
    this.ui.renderBook(book);
    this.refreshStats();

    this.DOM.container.formModal.classList.add("hidden");
  }

  handleBookActions(event) {
    const bookEl = event.target.closest(".book");
    if (!bookEl) return;

    const id = bookEl.dataset.id;
    const book = this.library.getBook(id);

    if (event.target.classList.contains("remove-book")) {
      this.library.removeBook(id);
      this.ui.renderAll(this.library.books);
    }

    if (event.target.classList.contains("plus-btn")) {
      book.incrementPage();
      this.ui.updateBook(book, bookEl);
    }

    if (event.target.classList.contains("minus-btn")) {
      book.decrementPage();
      this.ui.updateBook(book, bookEl);
    }

    if (event.target.classList.contains("toggle-read")) {
      book.toggleRead();
      this.ui.updateBook(book, bookEl);
    }

    this.refreshStats();
  }

  refreshStats() {
    const stats = this.library.getStats();
    this.ui.updateStats(stats);
  }
}

const app = new App(DOM);
