let myLibrary = [];

function Book(title, author, pages, read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

Book.prototype.toggleRead = function () {
  this.read = !this.read;
};

function saveLibrary() {
  localStorage.setItem('library', JSON.stringify(myLibrary));
}

function loadLibrary() {
  const storedLibrary = localStorage.getItem('library');
  if (storedLibrary) {
    myLibrary = JSON.parse(storedLibrary).map(bookData => {
      const book = new Book(bookData.title, bookData.author, bookData.pages, bookData.read);
      book.id = bookData.id;
      return book;
    });
  }
}

function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
  saveLibrary();
  displayBooks();
}

function removeBook(id) {
  const card = document.querySelector(`[data-id="${id}"]`);
  if (card) {
    // Add fade-out class
    card.style.animation = 'fadeOut 0.3s ease-in-out';
    setTimeout(() => {
      const index = myLibrary.findIndex(book => book.id === id);
      if (index !== -1) {
        myLibrary.splice(index, 1);
        saveLibrary();
        displayBooks();
      }
    }, 300); // Match animation duration
  }
}


function displayBooks() {
  const libraryContainer = document.getElementById('library');
  libraryContainer.innerHTML = '';

  myLibrary.forEach(book => {
    const bookCard = document.createElement('div');
    bookCard.classList.add('book-card');
    bookCard.setAttribute('data-id', book.id);

    bookCard.innerHTML = `
      <h3>${book.title}</h3>
      <p>by ${book.author}</p>
      <p>${book.pages} pages</p>
      <p>Status: ${book.read ? 'Read' : 'Not Read'}</p>
      <button class="toggle-read">Toggle Read</button>
      <button class="remove-book">Remove</button>
    `;

    bookCard.querySelector('.toggle-read').addEventListener('click', () => {
      book.toggleRead();
      saveLibrary();
      displayBooks();
    });

    bookCard.querySelector('.remove-book').addEventListener('click', () => {
      removeBook(book.id);
    });

    libraryContainer.appendChild(bookCard);
  });
}

// Elements
const newBookBtn = document.getElementById('newBookBtn');
const bookDialog = document.getElementById('bookDialog');
const cancelBtn = document.getElementById('cancelBtn');
const bookForm = document.getElementById('bookForm');

// Open modal
newBookBtn.addEventListener('click', () => {
  bookDialog.showModal();
});

// Cancel modal
cancelBtn.addEventListener('click', () => {
  bookDialog.close();
});

// Handle form submit
bookForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const title = document.getElementById('title').value.trim();
  const author = document.getElementById('author').value.trim();
  const pages = document.getElementById('pages').value.trim();
  const read = document.getElementById('read').checked;

  if (title && author && pages) {
    addBookToLibrary(title, author, pages, read);
    bookForm.reset();
    bookDialog.close();
  } else {
    alert('Please fill in all fields.');
  }
});

// Load and display on page load
window.addEventListener('DOMContentLoaded', () => {
  loadLibrary();
  displayBooks();
});
