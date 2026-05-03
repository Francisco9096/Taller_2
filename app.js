
// Array que contiene la información de los libros.
// Cada libro es un objeto con:
// - title: título del libro
// - category: categoría (coincide con los filtros)
// - description: reseña que se mostrará en el modal

const books = [
  {
    title: "Cien años de soledad",
    category: "Ficción",
    description: "Novela de Gabriel García Márquez sobre la familia Buendía y el pueblo de Macondo."
  },
  {
    title: "Breves respuestas a las grandes preguntas",
    category: "Ciencia",
    description: "Stephen Hawking reflexiona sobre los grandes misterios del universo."
  },
  {
    title: "Sapiens: De animales a dioses",
    category: "Historia",
    description: "Yuval Noah Harari analiza la evolución del ser humano y la sociedad."
  },
  {
    title: "El origen de las especies",
    category: "Ciencia",
    description: "Charles Darwin expone la teoría de la evolución por selección natural."
  },
  {
    title: "Don Quijote de la Mancha",
    category: "Ficción",
    description: "La obra clásica de Miguel de Cervantes sobre el caballero de la triste figura."
  },
  {
    title: "Historia de América Latina",
    category: "Historia",
    description: "Un recorrido por los hechos históricos más importantes de la región."
  }
];


// Array que contiene la información de los libros.
// Cada libro es un objeto con:
// - title: título del libro
// - category: categoría (coincide con los filtros)
// - description: reseña que se mostrará en el modal

const booksContainer = document.getElementById("books-container");
// Contenedor donde se insertan dinámicamente las tarjetas de libro
const checkboxes = document.querySelectorAll(".filters input");
// Lista de checkboxes de categorías



// ======================================================
// FUNCIÓN: RENDERIZAR LIBROS
// ======================================================
// Recibe un arreglo de libros y los muestra en la página
// Cada libro se convierte en una tarjeta (article)

function renderBooks(filteredBooks) {
  // Limpia el contenedor antes de renderizar
  booksContainer.innerHTML = "";
  
  // Recorre el arreglo de libros y crea una tarjeta por cada uno
  if (filteredBooks.length === 0) {
    booksContainer.innerHTML = "<p>No hay libros para esta categoría.</p>";
    return;
  }

  filteredBooks.forEach(book => {
    const card = document.createElement("article");
    card.classList.add("book-card");

    // Contenido HTML de la tarjeta
    card.innerHTML = `
      <h3>${book.title}</h3>
      <p>${book.category}</p>
    `;

    // Evento click: al hacer clic en una tarjeta
    // se abre el modal con la reseña del l

    card.addEventListener("click", () => {
      openModal(book);
    });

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

// ===== Modal =====
const modal = document.getElementById("book-modal");
const closeModalBtn = document.getElementById("close-modal");

const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalDescription = document.getElementById("modal-description");

function openModal(book) {
  modalTitle.textContent = book.title;
  modalCategory.textContent = book.category;
  modalDescription.textContent = book.description;
  modal.classList.add("active");
}

closeModalBtn.addEventListener("click", () => {
  modal.classList.remove("active");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});