// ===== Datos de libros =====
const books = [
  { title: "Cien años de soledad", category: "Ficción" },
  { title: "Breves respuestas a las grandes preguntas", category: "Ciencia" },
  { title: "Sapiens: De animales a dioses", category: "Historia" },
  { title: "El origen de las especies", category: "Ciencia" },
  { title: "Don Quijote de la Mancha", category: "Ficción" },
  { title: "Historia de América Latina", category: "Historia" }
];

// ===== Elementos del DOM =====
const booksContainer = document.getElementById("books-container");
const checkboxes = document.querySelectorAll(".filters input");

// ===== Función para renderizar libros =====
function renderBooks(filteredBooks) {
  booksContainer.innerHTML = "";

  if (filteredBooks.length === 0) {
    booksContainer.innerHTML = "<p>No hay libros para esta categoría.</p>";
    return;
  }

  filteredBooks.forEach(book => {
    const card = document.createElement("article");
    card.classList.add("book-card");
    card.innerHTML = `
      <h3>${book.title}</h3>
      <p>${book.category}</p>
    `;
    booksContainer.appendChild(card);
  });
}

// ===== Obtener categorías seleccionadas =====
function getSelectedCategories() {
  return Array.from(checkboxes)
    .filter(cb => cb.checked)
    .map(cb => cb.dataset.category);
}

// ===== Filtrar libros =====
function filterBooks() {
  const selectedCategories = getSelectedCategories();

  if (selectedCategories.length === 0) {
    renderBooks(books);
    return;
  }

  const filtered = books.filter(book =>
    selectedCategories.includes(book.category)
  );

  renderBooks(filtered);
}

// ===== Eventos =====
checkboxes.forEach(cb =>
  cb.addEventListener("change", filterBooks)
);

// ===== Inicialización =====
renderBooks(books);