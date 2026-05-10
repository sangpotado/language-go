const NAV_LINKS = [
    { name: 'Academic Program', href: '#academic-program' },
    { name: 'Curriculum', href: '#curriculum' },
    { name: 'About Us', href: '#about-us' }
];

const LOGO_URL = "./assets/languagego_logo.png";

export default function Navbar() {
    return `
        <nav class="navbar">
            <div class="container nav-container">
                <a href="#" class="nav-logo">
                    <img src="${LOGO_URL}" alt="Language Go Logo">
                </a>
                
                <ul class="nav-links">
                    ${NAV_LINKS.map(link => `
                        <li><a href="${link.href}" class="nav-link">${link.name}</a></li>
                    `).join('')}
                    <li><button class="btn-primary">Apply Now</button></li>
                </ul>
            </div>
        </nav>
    `;
}
