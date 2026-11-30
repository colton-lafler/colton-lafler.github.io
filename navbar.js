
class MainNavigation extends HTMLElement {
    connectedCallback() {
        const path = window.location.pathname;

        // Find the root directory
        const root = path.includes('/work/') || path.includes('/pages/')
            ? '../'
            : './';

        const homePath = root + 'index.html';
        const aboutPath = root + 'about.html';
        const resumePath = root + 'resume.html';
        const workPath = root + 'work/';

        this.innerHTML = `
            <style>
                main-nav {
                    display: block;
                    font-family: system-ui, sans-serif;
                }

                main-nav nav {
                    background: #1a1a1a;
                    padding: 1rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border-bottom: 2px solid #333;
                }

                main-nav .logo a {
                    font-weight: bold;
                    font-size: 1.2rem;
                    color: #00ffcc;
                    text-decoration: none;
                }

                main-nav .nav-links {
                    display: flex;
                    gap: 20px;
                    align-items: center;
                    list-style: none;
                    margin: 0;
                    padding: 0;
                }

                main-nav a {
                    color: #fff;
                    text-decoration: none;
                }

                main-nav a:hover,
                main-nav a:focus-visible {
                    color: #00ffcc;
                }

                main-nav .dropdown {
                    position: relative;
                }

                main-nav .dropdown-trigger {
                    color: #fff;
                    background: none;
                    border: 0;
                    border-bottom: 1px dashed #00ffcc;
                    padding: 0 0 2px;
                    cursor: pointer;
                    font: inherit;
                }

                main-nav .dropdown-menu {
                    display: none;
                    position: absolute;
                    top: 100%;
                    right: 0;
                    width: 200px;
                    padding: 10px;
                    margin: 0;
                    list-style: none;
                    background: #222;
                    border: 1px solid #333;
                    z-index: 1000;
                }

                main-nav .dropdown-menu.show {
                    display: block;
                }

                main-nav .dropdown-menu a {
                    display: block;
                    padding: 8px 5px;
                    color: #ccc;
                }

                main-nav .dropdown-menu a:hover {
                    color: #00ffcc;
                    background: #2a2a2a;
                }

                @media (max-width: 600px) {
                    main-nav nav {
                        flex-direction: column;
                        gap: 15px;
                    }

                    main-nav .nav-links {
                        flex-wrap: wrap;
                        justify-content: center;
                        gap: 15px;
                    }
                }
            </style>

            <nav>
                <div class="logo">
                    <a href="${homePath}">PORTFOLIO</a>
                </div>

                <ul class="nav-links">
                    <li><a href="${homePath}">Home</a></li>
                    <li><a href="${aboutPath}">About Me</a></li>
                    <li><a href="${resumePath}">Resume</a></li>

                    <li class="dropdown">
                        <button class="dropdown-trigger"
                            type="button"
                            aria-expanded="false">
                            My Work ▼
                        </button>

                        <ul class="dropdown-menu">
                            ${Array.from({ length: 8 }, (_, i) => `
                                <li>
                                    <a href="${workPath}work${i + 1}.html">
                                        0${i + 1}. Project ${i + 1}
                                    </a>
                                </li>
                            `).join('')}
                        </ul>
                    </li>
                </ul>
            </nav>
        `;

        const dropdown = this.querySelector('.dropdown');
        const menu = this.querySelector('.dropdown-menu');
        const trigger = this.querySelector('.dropdown-trigger');

        trigger.addEventListener('click', (event) => {
            event.stopPropagation();

            const isOpen = menu.classList.toggle('show');
            trigger.setAttribute('aria-expanded', isOpen);
        });

        dropdown.addEventListener('mouseenter', () => {
            menu.classList.add('show');
            trigger.setAttribute('aria-expanded', 'true');
        });

        dropdown.addEventListener('mouseleave', () => {
            menu.classList.remove('show');
            trigger.setAttribute('aria-expanded', 'false');
        });

        document.addEventListener('click', (event) => {
            if (!dropdown.contains(event.target)) {
                menu.classList.remove('show');
                trigger.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

customElements.define('main-nav', MainNavigation);
