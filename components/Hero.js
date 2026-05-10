const HERO_CONTENT = {
    titleLine1: "English is not just something you study —",
    titleHighlight: "it's something you live.",
    description: "Welcome to Language to Go. A premium English program designed for adults and professionals who want to elevate their communication, career growth, and global mindset.",
    primaryCta: "Begin Your Journey",
    secondaryCta: "Explore Programs",
    backgroundImage: "./assets/fractal2.png"
    // backgroundImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
};
//color: var(--brand-accent) rgba(94, 231, 63, 0.94)
export default function Hero() {
    return `
        <section class="hero">
            <div class="hero-bg">
                <img src="${HERO_CONTENT.backgroundImage}" alt="Professional Environment">
                <div class="hero-overlay"></div>
            </div>
            
            <div class="container hero-content">
                <h1 class="hero-title font-display">
                    ${HERO_CONTENT.titleLine1} <br>
                    <span class="italic" style="color:rgba(234, 20, 187, 0.94); text-decoration: underline; text-decoration-color: rgba(167, 238, 164, 0.94); text-underline-offset: 8px;">
                        ${HERO_CONTENT.titleHighlight}
                    </span> 
                </h1>
                <p class="hero-description">
                    ${HERO_CONTENT.description}
                </p>
                <div class="hero-actions">
                    <button class="btn-primary" style="padding: 1rem 2rem; font-size: 1.1rem;">
                        ${HERO_CONTENT.primaryCta} →
                    </button>
                    <button class="btn-outline" style="padding: 1rem 2rem; font-size: 1.1rem;">
                        ${HERO_CONTENT.secondaryCta}
                    </button>
                </div>
            </div>
        </section>
    `;
}
