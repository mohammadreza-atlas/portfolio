(() => {
    const path = window.location.pathname;
    const segments = path.split('/').filter(Boolean);
    const isArticle = segments.includes('articles');
    const isBlog = segments.includes('blog');
    const base = isArticle ? '../../' : isBlog ? '../' : '';

    const items = [
        { file: 'index.html', key: 'home', label: 'خانه', icon: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>' },
        { file: 'services.html', key: 'services', label: 'خدمات', icon: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>' },
        { file: 'contact.html', key: 'contact', label: 'درخواست همکاری', icon: '<path d="M12 5v14M5 12h14"/>' },
        { file: 'blog/index.html', key: 'blog', label: 'وبلاگ', icon: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5z"/><path d="M8 8h8M8 12h8M8 16h5"/>' },
        { file: 'projects.html', key: 'projects', label: 'نمونه‌کار', icon: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>' }
    ];

    const nav = document.createElement('nav');
    nav.className = 'mobile-bottom-nav';
    nav.setAttribute('aria-label', 'ناوبری اصلی');
    nav.innerHTML = items.map((item, index) => {
        const href = base + item.file;
        const cta = item.key === 'contact';
        return `<a class="mobile-bottom-link${cta ? ' mobile-bottom-cta' : ''}" href="${href}" data-page="${item.key}" aria-label="${item.label}">
            <span class="mobile-bottom-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${item.icon}</svg></span>
            <span class="mobile-bottom-label">${item.label}</span>
        </a>`;
    }).join('');
    document.body.appendChild(nav);

    const file = segments[segments.length - 1] || 'index.html';
    let active = isBlog ? 'blog' : file.replace(/\.html$/, '');
    if (!active || active === 'index') active = isBlog ? 'blog' : 'home';
    if (active === 'project-details') active = 'projects';
    const activeLink = nav.querySelector(`[data-page="${active}"]`);
    if (activeLink) {
        activeLink.classList.add('is-active');
        activeLink.setAttribute('aria-current', 'page');
    }
})();
