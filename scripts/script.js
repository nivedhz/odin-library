const DOM = {
  button: {
    newBookBtn: document.getElementById("new-book-btn"),
    closeFormBtn: document.getElementById("close-form"),
  },
  input: {
    title: document.querySelector("#title"),
    author: document.querySelector("#author"),
    pagesCompleted: document.querySelector("#pages-completed"),
    totalPages: document.querySelector("#total-pages"),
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

function updateBook(book, bookEl) {
  bookEl.querySelector(".pages__completed").textContent = book.pagesCompleted;
  bookEl.querySelector(".toggle-read").textContent = book.readStat;
}

function removeBook(id) {
  state.books = state.books.filter((book) => book.id !== id);
  DOM.container.main.replaceChildren();
  state.books.forEach((book) => {
    renderUI(book);
  });
}
function handleBookActions(event) {
  const bookEl = event.target.closest(".book");
  if (!bookEl) return;

  const id = bookEl.dataset.id;
  const book = state.books.find((b) => b.id === id);

  if (event.target.classList.contains("remove-book")) {
    removeBook(id);
  }
  if (event.target.classList.contains("plus-btn")) {
    book.pagesCompleted++;
    updateBook(book, bookEl);
  }
  if (event.target.classList.contains("minus-btn")) {
    book.pagesCompleted--;
    updateBook(book, bookEl);
  }
  if (event.target.classList.contains("toggle-read")) {
    book.readStat = book.readStat === "Read" ? "Not Read" : "Read";
    updateBook(book, bookEl);
  }
  updateStats();
}

DOM.container.main.addEventListener("click", handleBookActions);

DOM.button.newBookBtn.addEventListener("click", () => {
  DOM.container.formModal.classList.remove("hidden");
});

DOM.button.closeFormBtn.addEventListener("click", () => {
  DOM.container.formModal.classList.add("hidden");
});

DOM.input.title.addEventListener("input", () =>
  DOM.input.title.setCustomValidity(""),
);
DOM.input.author.addEventListener("input", () =>
  DOM.input.author.setCustomValidity(""),
);
DOM.input.pagesCompleted.addEventListener("input", () =>
  DOM.input.pagesCompleted.setCustomValidity(""),
);
DOM.input.totalPages.addEventListener("input", () =>
  DOM.input.totalPages.setCustomValidity(""),
);

DOM.container.form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!DOM.input.title.checkValidity() || DOM.input.title.value.trim() === "") {
    console.log("title", DOM.input.title.checkValidity());
    DOM.input.title.setCustomValidity("Please Enter a Proper Title");
    DOM.input.title.reportValidity();
    return;
  }
  if (
    !DOM.input.author.checkValidity() ||
    DOM.input.author.value.trim() === ""
  ) {
    console.log("author", DOM.input.author.checkValidity());
    DOM.input.author.setCustomValidity("Please Enter a Proper Author Name");
    DOM.input.author.reportValidity();
    return;
  }
  if (
    !DOM.input.pagesCompleted.checkValidity() ||
    DOM.input.pagesCompleted.value === ""
  ) {
    console.log("pagesCompleted", DOM.input.pagesCompleted.checkValidity());
    DOM.input.pagesCompleted.setCustomValidity("Please Enter a Proper Value");
    DOM.input.pagesCompleted.reportValidity();
    return;
  }
  if (
    !DOM.input.totalPages.checkValidity() ||
    DOM.input.totalPages.value === ""
  ) {
    console.log("totalPages", DOM.input.totalPages.checkValidity());
    DOM.input.totalPages.setCustomValidity("Please Enter a Proper Value");
    DOM.input.totalPages.reportValidity();
    return;
  }

  DOM.input.title.setCustomValidity("");
  DOM.input.author.setCustomValidity("");
  DOM.input.pagesCompleted.setCustomValidity("");
  DOM.input.totalPages.setCustomValidity("");
  const data = new FormData(DOM.container.form);
  const values = Object.fromEntries(data.entries());
  addBook(
    values.author,
    values.title,
    Number(values.pagesCompleted),
    Number(values.totalPages),
  );
  DOM.container.formModal.classList.add("hidden");
});
