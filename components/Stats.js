const stats = [
    { label: 'Years of Excellence', value: '5+', description: 'Since 2021' },
    { label: 'Alumni Professionals', value: '500+', description: 'Global impact' },
    { label: 'Satisfaction Rate', value: '99%', description: 'Verified feedback' },
];

export default function Stats() {
    return `
        <section class="section-padding" style="background-color: var(--white); border-bottom: 1px solid var(--border-light);">
            <div class="container">
                <div class="stats-grid">
                    ${stats.map(stat => `
                        <div class="stat-card">
                            <div class="stat-value">${stat.value}</div>
                            <div class="stat-label">${stat.label}</div>
                            <div style="font-size: 0.75rem; opacity: 0.4; margin-top: 0.5rem;">${stat.description}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    `;
}
