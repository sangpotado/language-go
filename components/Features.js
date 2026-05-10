const features = [
    {
        title: 'Individual - Focus',
        description: '5–10 person classes, grouping students by professional maturity and age as well as language level to ensure maximum peer-to-peer value.'
    },
    {
        title: 'The "English Clinic"',
        description: 'Replace generic lessons with "real-work" sessions. Bring your actual emails, presentations, or reports to class for professional polishing by experts.'
    },
    {
        title: 'High-Stakes Simulations',
        description: 'Exclusive focus on critical boardroom scenarios: salary negotiations, conflict resolution, or leading cross-border meetings.'
    },
    {
        title: 'Career Advancement',
        description: 'We don’t just teach grammar; we build the linguistic confidence required to step into senior global leadership roles.'
    }
];

export default function Features() {
    return `
        <section id="academic-program" class="section-padding">
            <div class="container features-container">
                <div class="features-intro">
                    <h2 class="font-display" style="font-size: 3rem; margin-bottom: 1.5rem; line-height: 1.2;">
                        What makes us <br><span class="italic underline" style="color: var(--brand-accent)">distinctive?</span>
                    </h2>
                    <p style="font-size: 1.125rem; opacity: 0.7; margin-bottom: 2rem;">
                        Generic language schools focus on exams. We focus on your career. Our methodology is designed for the high-precision needs of modern professionals.
                    </p>
                    <div style="height: 2px; width: 80px; background-color: var(--brand-accent);"></div>
                </div>
                
                <div class="features-grid">
                    ${features.map(feature => `
                        <div class="feature-card">
                            <h3 class="feature-title">${feature.title}</h3>
                            <p class="feature-desc">${feature.description}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    `;
}
