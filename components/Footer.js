const FOOTER_CONTENT = {
    description: "Elevating professional communication for Vietnam's next generation of global leaders.",
    sections: [
        {
            title: "Programs",
            links: [
                { name: "English Clinic", href: "#" },
                { name: "Leadership English", href: "#" },
                { name: "Negotiation Skills", href: "#" },
                { name: "Custom Corporate", href: "#" }
            ]
        },
        {
            title: "School",
            links: [
                { name: "About Us", href: "#" },
                { name: "Curriculum", href: "#" },
                { name: "Careers", href: "#" },
                { name: "Privacy Policy", href: "#" }
            ]
        }
    ],
    contact: {
        address: "District 1, Ho Chi Minh City, VN",
        phone: "+84 (0) 28 123 4567",
        email: "hello@languagego.edu.vn"
    },
    copyright: "© 2026 Language Go Institute. All rights reserved.",
    logoUrl: "./assets/languagego_logo.png"
};

export default function Footer() {
    return `
        <footer>
            <div class="container footer-grid">
                <div class="footer-info">
                    <img src="${FOOTER_CONTENT.logoUrl}" alt="Language Go Logo" style="height: 40px; margin-bottom: 1.5rem;">
                    <p class="footer-desc">${FOOTER_CONTENT.description}</p>
                </div>
                
                ${FOOTER_CONTENT.sections.map(section => `
                    <div>
                        <h4 class="footer-title">${section.title}</h4>
                        <ul class="footer-links">
                            ${section.links.map(link => `
                                <li><a href="${link.href}">${link.name}</a></li>
                            `).join('')}
                        </ul>
                    </div>
                `).join('')}
                
                <div>
                    <h4 class="footer-title">Connect</h4>
                    <ul class="footer-links">
                        <li>${FOOTER_CONTENT.contact.address}</li>
                        <li>${FOOTER_CONTENT.contact.phone}</li>
                        <li>${FOOTER_CONTENT.contact.email}</li>
                    </ul>
                </div>
            </div>
            
            <div class="container footer-bottom">
                <p>${FOOTER_CONTENT.copyright}</p>
                <p>Crafted for Professionals in Vietnam</p>
            </div>
        </footer>
    `;
}
