let loadedMovies = [];
let currentIndex = 0;

const gallery = document.getElementById('gallery');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalYearRating = document.getElementById('modal-year-rating');
const modalDescription = document.getElementById('modal-description');
const closeBtn = document.querySelector('.close');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

// Array con 6 películas (¡EDÍTALO AQUÍ: posters LOCALES en './fotos/'!)
const movies = [
    {
        poster: './fotos/inception.jpg',  // Cambia por tu archivo real
        title: 'Inception',
        year: 2010,
        rating: 8.8,
        description: 'Un ladrón que roba secretos corporativos a través del uso de la tecnología de sueños compartidos es dado la tarea inversa de plantar una idea en la mente de un CEO.'
    },
    {
        poster: './fotos/godfather.jpg',
        title: 'The Godfather',
        year: 1972,
        rating: 9.2,
        description: 'El patriarca de una dinastía criminal en decadencia transfiere el control de su imperio clandestino a su hijo reacio.'
    },
    {
        poster: './fotos/pulp-fiction.jpg',
        title: 'Pulp Fiction',
        year: 1994,
        rating: 8.9,
        description: 'Las vidas de dos mafiosos, un boxeador, un gángster y su esposa se entrecruzan en cuatro historias de violencia y redención.'
    },
    {
        poster: './fotos/forrest-gump.jpg',
        title: 'Forrest Gump',
        year: 1994,
        rating: 8.8,
        description: 'La historia de un hombre con un bajo coeficiente intelectual que sobrevive a varios eventos históricos mientras se enamora de una chica de su infancia.'
    },
    {
        poster: './fotos/matrix.jpg',
        title: 'The Matrix',
        year: 1999,
        rating: 8.7,
        description: 'Un hacker informático descubre que la realidad que percibe es una simulación creada por máquinas para mantener a los humanos controlados.'
    },
    {
        poster: './fotos/schindlers-list.jpg',
        title: "Schindler's List",
        year: 1993,
        rating: 9.0,
        description: 'En la Polonia ocupada por los nazis, un empresario alemán salva la vida de más de mil judíos polacos al emplearlos en su fábrica de utensilios de cocina.'
    }
    // Ejemplo para agregar más: { poster: './fotos/tu-peli.jpg', title: 'Tu Película', ... }
];

// Cargar las 6 películas con stagger wave
movies.forEach((movie, index) => {
    setTimeout(() => createCard(movie, index), index * 200);
});

// Función para crear cada card
function createCard(movie, index) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.index = index;

    const img = document.createElement('img');
    img.src = movie.poster;
    img.alt = movie.title;
    img.loading = 'lazy';
    img.onload = () => {
        card.classList.add('animate-in');
        setTimeout(() => card.classList.add('reveal'), 800);
    };
    img.onerror = () => {
        // Fallback a placeholder si no carga
        img.src = `https://via.placeholder.com/300x450/FF6B6B/FFFFFF?text=${movie.title}`;
        card.classList.add('animate-in', 'reveal');
        console.warn(`No se encontró: ${movie.poster}. Usa placeholder.`);
    };

    card.appendChild(img);

    const overlay = document.createElement('div');
    overlay.classList.add('overlay');
    overlay.innerHTML = `<span><i class="fas fa-play"></i> ${movie.title}</span>`;
    card.appendChild(overlay);

    card.addEventListener('click', () => openModal(index));
    gallery.appendChild(card);

    loadedMovies.push(movie);
}

// Scroll reveals
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

observer.observe(gallery);

// Abrir modal
function openModal(index) {
    currentIndex = index;
    const movie = loadedMovies[index];
    modalImg.src = movie.poster;
    modalImg.alt = movie.title;
    modalTitle.textContent = movie.title;
    modalYearRating.innerHTML = `<span>${movie.year}</span> <i class="fas fa-star"></i> ${movie.rating}/10`;
    modalDescription.textContent = movie.description;
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Cerrar modal
function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = '';
}

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + loadedMovies.length) % loadedMovies.length;
    openModal(currentIndex);
});

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % loadedMovies.length;
    openModal(currentIndex);
});

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) closeModal();
});