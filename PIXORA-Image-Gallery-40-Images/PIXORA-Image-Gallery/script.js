// ======================================
// PIXORA - IMAGE GALLERY JAVASCRIPT
// 40 photographs | 10 in each category
// ======================================

const images = [
    {
        id: 1,
        title: "Mountain Dreams",
        category: "Nature",
        url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000&q=85",
        layout: "wide"
    },
    {
        id: 2,
        title: "Forest Escape",
        category: "Nature",
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1000&q=85",
        layout: "tall"
    },
    {
        id: 3,
        title: "Golden Sunset",
        category: "Nature",
        url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000&q=85",
        layout: ""
    },
    {
        id: 4,
        title: "Waterfall Paradise",
        category: "Nature",
        url: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1000&q=85",
        layout: "wide"
    },
    {
        id: 5,
        title: "Snowy Mountains",
        category: "Nature",
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000&q=85",
        layout: "tall"
    },
    {
        id: 6,
        title: "Lakeside Calm",
        category: "Nature",
        url: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1000&q=85",
        layout: ""
    },
    {
        id: 7,
        title: "Autumn Forest",
        category: "Nature",
        url: "https://images.unsplash.com/photo-1507371341162-763b5e4192c3?w=1000&q=85",
        layout: ""
    },
    {
        id: 8,
        title: "Desert Dunes",
        category: "Nature",
        url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1000&q=85",
        layout: "wide"
    },
    {
        id: 9,
        title: "Green Valley",
        category: "Nature",
        url: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1000&q=85",
        layout: ""
    },
    {
        id: 10,
        title: "Ocean Cliffs",
        category: "Nature",
        url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1000&q=85",
        layout: "tall"
    },
    {
        id: 11,
        title: "Ocean Paradise",
        category: "Travel",
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&q=85",
        layout: "tall"
    },
    {
        id: 12,
        title: "City Lights",
        category: "Travel",
        url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1000&q=85",
        layout: ""
    },
    {
        id: 13,
        title: "Tropical Beach",
        category: "Travel",
        url: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1000&q=85",
        layout: "tall"
    },
    {
        id: 14,
        title: "Italian Coast",
        category: "Travel",
        url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1000&q=85",
        layout: "wide"
    },
    {
        id: 15,
        title: "Paris Streets",
        category: "Travel",
        url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1000&q=85",
        layout: ""
    },
    {
        id: 16,
        title: "Japanese Streets",
        category: "Travel",
        url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1000&q=85",
        layout: ""
    },
    {
        id: 17,
        title: "Mountain Village",
        category: "Travel",
        url: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1000&q=85",
        layout: "wide"
    },
    {
        id: 18,
        title: "Desert Adventure",
        category: "Travel",
        url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1000&q=85",
        layout: ""
    },
    {
        id: 19,
        title: "Coastal Escape",
        category: "Travel",
        url: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=1000&q=85",
        layout: ""
    },
    {
        id: 20,
        title: "Historic City",
        category: "Travel",
        url: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=1000&q=85",
        layout: "tall"
    },
    {
        id: 21,
        title: "Modern Architecture",
        category: "Architecture",
        url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1000&q=85",
        layout: ""
    },
    {
        id: 22,
        title: "Urban Design",
        category: "Architecture",
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000&q=85",
        layout: "wide"
    },
    {
        id: 23,
        title: "Glass Tower",
        category: "Architecture",
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&q=85",
        layout: "tall"
    },
    {
        id: 24,
        title: "Minimalist House",
        category: "Architecture",
        url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000&q=85",
        layout: ""
    },
    {
        id: 25,
        title: "Concrete Geometry",
        category: "Architecture",
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000&q=85",
        layout: ""
    },
    {
        id: 26,
        title: "Curved Facade",
        category: "Architecture",
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000&q=85",
        layout: "wide"
    },
    {
        id: 27,
        title: "Grand Interior",
        category: "Architecture",
        url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=85",
        layout: ""
    },
    {
        id: 28,
        title: "Modern Villa",
        category: "Architecture",
        url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000&q=85",
        layout: "tall"
    },
    {
        id: 29,
        title: "City Skyline",
        category: "Architecture",
        url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000&q=85",
        layout: ""
    },
    {
        id: 30,
        title: "Architectural Detail",
        category: "Architecture",
        url: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1000&q=85",
        layout: "wide"
    },
    {
        id: 31,
        title: "Delicious Breakfast",
        category: "Food",
        url: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1000&q=85",
        layout: ""
    },
    {
        id: 32,
        title: "Sweet Dessert",
        category: "Food",
        url: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1000&q=85",
        layout: ""
    },
    {
        id: 33,
        title: "Fresh Healthy Food",
        category: "Food",
        url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000&q=85",
        layout: "wide"
    },
    {
        id: 34,
        title: "Fresh Pizza",
        category: "Food",
        url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000&q=85",
        layout: "tall"
    },
    {
        id: 35,
        title: "Coffee Moments",
        category: "Food",
        url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1000&q=85",
        layout: ""
    },
    {
        id: 36,
        title: "Pasta Delight",
        category: "Food",
        url: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1000&q=85",
        layout: ""
    },
    {
        id: 37,
        title: "Berry Pancakes",
        category: "Food",
        url: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=1000&q=85",
        layout: "wide"
    },
    {
        id: 38,
        title: "Sushi Selection",
        category: "Food",
        url: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1000&q=85",
        layout: ""
    },
    {
        id: 39,
        title: "Avocado Toast",
        category: "Food",
        url: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=1000&q=85",
        layout: ""
    },
    {
        id: 40,
        title: "Chocolate Cake",
        category: "Food",
        url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000&q=85",
        layout: "tall"
    }
];


// SELECT HTML ELEMENTS
const galleryGrid = document.getElementById("galleryGrid");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const categoryFilters = document.getElementById("categoryFilters");
const imageCount = document.getElementById("imageCount");
const noResults = document.getElementById("noResults");

const favoriteToggle = document.getElementById("favoriteToggle");
const showFavorites = document.getElementById("showFavorites");
const favCount = document.getElementById("favCount");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxCounter = document.getElementById("lightboxCounter");

const closeLightbox = document.getElementById("closeLightbox");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const lightboxFavorite = document.getElementById("lightboxFavorite");
const downloadBtn = document.getElementById("downloadBtn");

// APPLICATION STATE
let selectedCategory = "All";
let searchTerm = "";
let favoritesOnly = false;
let currentIndex = 0;

function loadFavorites() {
    try {
        const saved = JSON.parse(localStorage.getItem("pixoraFavorites"));
        return Array.isArray(saved)
            ? saved.filter(id => images.some(image => image.id === id))
            : [];
    } catch (error) {
        return [];
    }
}

let favorites = loadFavorites();

function saveFavorites() {
    try {
        localStorage.setItem("pixoraFavorites", JSON.stringify(favorites));
    } catch (error) {
        console.warn("Favorites could not be saved.");
    }
}

function updateFavoriteCount() {
    favCount.textContent = favorites.length;
}

function getFilteredImages() {
    return images.filter(image => {
        const matchesCategory =
            selectedCategory === "All" || image.category === selectedCategory;
        const matchesSearch =
            image.title.toLowerCase().includes(searchTerm) ||
            image.category.toLowerCase().includes(searchTerm);
        const matchesFavorite = !favoritesOnly || favorites.includes(image.id);

        return matchesCategory && matchesSearch && matchesFavorite;
    });
}

// DISPLAY GALLERY
function displayImages() {
    const filteredImages = getFilteredImages();
    galleryGrid.innerHTML = "";
    imageCount.textContent = `${filteredImages.length} Images`;
    noResults.classList.toggle("show", filteredImages.length === 0);

    filteredImages.forEach((image, index) => {
        const isFavorite = favorites.includes(image.id);
        const card = document.createElement("article");
        card.className = `gallery-card ${image.layout}`;
        card.style.animationDelay = `${Math.min(index * 0.025, 0.5)}s`;

        const img = document.createElement("img");
        img.src = image.url;
        img.alt = image.title;
        img.loading = "lazy";
        img.onerror = () => {
            img.alt = `${image.title} image could not be loaded`;
            card.classList.add("image-error");
        };

        const info = document.createElement("div");
        info.className = "card-info";

        const category = document.createElement("small");
        category.textContent = image.category.toUpperCase();

        const title = document.createElement("h3");
        title.textContent = image.title;
        info.append(category, title);

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const favoriteBtn = document.createElement("button");
        favoriteBtn.className = isFavorite ? "liked" : "";
        favoriteBtn.textContent = isFavorite ? "♥" : "♡";
        favoriteBtn.setAttribute("aria-label", isFavorite ? "Remove favorite" : "Add favorite");
        favoriteBtn.addEventListener("click", event => {
            event.stopPropagation();
            toggleFavorite(image.id);
        });
        actions.appendChild(favoriteBtn);

        card.addEventListener("click", () => {
            const currentImages = getFilteredImages();
            const index = currentImages.findIndex(item => item.id === image.id);
            openLightbox(index);
        });

        card.append(img, info, actions);
        galleryGrid.appendChild(card);
    });
}

// CATEGORY FILTERS
categoryFilters.addEventListener("click", event => {
    const button = event.target.closest(".category-btn");
    if (!button) return;

    document.querySelectorAll(".category-btn").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    selectedCategory = button.dataset.category;
    displayImages();
});

// SEARCH
searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value.toLowerCase().trim();
    clearSearch.style.display = searchInput.value ? "block" : "none";
    displayImages();
});

clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    searchTerm = "";
    clearSearch.style.display = "none";
    displayImages();
});

// FAVORITES
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(favoriteId => favoriteId !== id);
    } else {
        favorites.push(id);
    }

    saveFavorites();
    updateFavoriteCount();

    // Keep the current preview stable if its image is still in the filtered list.
    const current = lightbox.classList.contains("active")
        ? getFilteredImages()[currentIndex]
        : null;

    displayImages();

    if (lightbox.classList.contains("active")) {
        const updated = getFilteredImages();
        if (!updated.length) {
            closePreview();
        } else if (current) {
            const newIndex = updated.findIndex(item => item.id === current.id);
            currentIndex = newIndex >= 0 ? newIndex : Math.min(currentIndex, updated.length - 1);
            updateLightbox();
        } else {
            currentIndex = Math.min(currentIndex, updated.length - 1);
            updateLightbox();
        }
    }
}

function toggleFavoritesView() {
    favoritesOnly = !favoritesOnly;
    showFavorites.classList.toggle("active", favoritesOnly);
    favoriteToggle.classList.toggle("active", favoritesOnly);
    showFavorites.setAttribute("aria-pressed", String(favoritesOnly));
    displayImages();

    if (favoritesOnly) {
        document.getElementById("gallery").scrollIntoView({ behavior: "smooth" });
    }
}

showFavorites.addEventListener("click", toggleFavoritesView);
favoriteToggle.addEventListener("click", toggleFavoritesView);

// LIGHTBOX
function openLightbox(index) {
    const filteredImages = getFilteredImages();
    if (!filteredImages.length || index < 0) return;

    currentIndex = index;
    updateLightbox();
    lightbox.classList.add("active");
    document.body.classList.add("modal-open");
    closeLightbox.focus();
}

function updateLightbox() {
    const filteredImages = getFilteredImages();
    if (!filteredImages.length) return;

    const image = filteredImages[currentIndex];
    lightboxImage.src = image.url;
    lightboxImage.alt = image.title;
    lightboxTitle.textContent = image.title;
    lightboxCategory.textContent = image.category.toUpperCase();
    lightboxCounter.textContent =
        `${String(currentIndex + 1).padStart(2, "0")} / ${String(filteredImages.length).padStart(2, "0")}`;
    updateLightboxFavorite();
}

function updateLightboxFavorite() {
    const image = getFilteredImages()[currentIndex];
    if (!image) return;

    const liked = favorites.includes(image.id);
    lightboxFavorite.textContent = liked ? "♥" : "♡";
    lightboxFavorite.classList.toggle("liked", liked);
    lightboxFavorite.setAttribute("aria-label", liked ? "Remove favorite" : "Add to favorites");
}

lightboxFavorite.addEventListener("click", () => {
    const image = getFilteredImages()[currentIndex];
    if (image) toggleFavorite(image.id);
});

function nextImage() {
    const filteredImages = getFilteredImages();
    if (!filteredImages.length) return;
    currentIndex = (currentIndex + 1) % filteredImages.length;
    updateLightbox();
}

function previousImage() {
    const filteredImages = getFilteredImages();
    if (!filteredImages.length) return;
    currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    updateLightbox();
}

nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", previousImage);

function closePreview() {
    lightbox.classList.remove("active");
    document.body.classList.remove("modal-open");
}

closeLightbox.addEventListener("click", closePreview);
lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closePreview();
});

document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("active")) return;
    if (event.key === "Escape") closePreview();
    if (event.key === "ArrowRight") nextImage();
    if (event.key === "ArrowLeft") previousImage();
});

// DOWNLOAD IMAGE
downloadBtn.addEventListener("click", async () => {
    const image = getFilteredImages()[currentIndex];
    if (!image) return;

    const filename = image.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".jpg";

    try {
        const response = await fetch(image.url);
        if (!response.ok) throw new Error("Download failed");

        const blob = await response.blob();
        const objectURL = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = objectURL;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(objectURL), 1000);
    } catch (error) {
        const link = document.createElement("a");
        link.href = image.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.click();
        alert("Direct download was unavailable. The image opened in a new tab. You can save it from there.");
    }
});

// INITIALIZE
document.getElementById("year").textContent = new Date().getFullYear();
updateFavoriteCount();
displayImages();
console.log("PIXORA Image Gallery is ready!");
