PIXORA — CREATIVE IMAGE GALLERY
================================

PROJECT FILES
- index.html   Main website structure
- style.css    Dark responsive design and animations
- script.js    Gallery data and interactive features

HOW TO RUN
1. Extract this ZIP folder.
2. Open the PIXORA-Image-Gallery folder in Visual Studio Code.
3. Open index.html in your browser, or use the Live Server extension.
4. Make sure you have an internet connection so Google Fonts and Unsplash photographs can load.

FEATURES
- 40 images: 10 Nature, 10 Travel, 10 Architecture, 10 Food
- Category filters and live search
- Favorites saved in browser localStorage
- Lightbox preview with next/previous controls
- Keyboard navigation: Left Arrow, Right Arrow, Escape
- Download button (direct image downloads depend on browser/CORS permissions)
- Responsive layout for desktop, tablet and mobile
- Hover animations and smooth transitions

CUSTOMIZING IMAGES
Open script.js and edit the `images` array near the top. Each image has:
id, title, category, url, layout.
Use a unique numeric id. Category must be Nature, Travel, Architecture or Food.
Use layout "wide", "tall", or "".

NOTE
Photographs are loaded from Unsplash URLs and are not bundled offline in this ZIP.
