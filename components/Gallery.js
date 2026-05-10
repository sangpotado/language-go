const images = [
    "./assets/fractal8.png",
    "./assets/fractal9.png",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800"
];

export default function Gallery() {
    return `
        <section class="section-padding gallery">
            <div class="container">
                <div class="text-center" style="margin-bottom: 4rem;">
                    <h2 class="font-display" style="font-size: 3rem; margin-bottom: 1rem;">Inside Language Go</h2>
                    <p style="opacity: 0.6;">Take a look at our environment and professional community.</p>
                </div>
                
                <div class="gallery-grid">
                    ${images.map(src => `
                        <div class="gallery-item">
                            <img src="${src}" alt="School environment">
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    `;
}
