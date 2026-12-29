
'use strict';

const { films, reels, podcasts } = window.PROJECTS;
const site = window.SITE;

const $ = id => document.getElementById(id);

const esc = s => String(s ?? '').replace(
    /[&<>"']/g,
    c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c])
);

const safeUrl = (u, fallback = '#') => {
    if (typeof u !== 'string') return fallback;
    if (/^(https:\/\/|mailto:|assets\/|#)/i.test(u)) return u;
    return fallback;
};


// ==============================
// HERO SECTION
// ==============================

for (const [id, key] of Object.entries({
    'hero-greeting': 'greeting',
    'hero-name': 'name',
    'hero-story': 'story',
    'hero-story-accent': 'storyAccent',
    'hero-tagline': 'tagline',
    'hero-intro': 'intro',
    'hero-note': 'note',
    'child-caption': 'childhoodCaption',
    'hero-button': 'button'
})) {
    const element = $(id);

    if (element) {
        element.textContent = site.hero[key] ?? '';
    }
}


// ==============================
// ABOUT ME & CONTACT
// ==============================

$('about-copy').innerHTML = site.aboutParagraphs
    .map(p => `<p>${esc(p)}</p>`)
    .join('');

$('contact-text').textContent = site.contactText;

const letterboxd = site.socials.find(
    s => s.label.toLowerCase() === 'letterboxd'
);

if (letterboxd) {
    $('about-letterboxd').href = safeUrl(letterboxd.url);
} else {
    $('about-letterboxd').hidden = true;
}

$('social-links').innerHTML = site.socials.map(s => `
    <a href="${esc(safeUrl(s.url))}"
        ${s.url.startsWith('mailto:')
            ? ''
            : 'target="_blank" rel="noopener"'}>
        ${esc(s.label)} ↗
    </a>
`).join('');


// ==============================
// PROFESSIONAL EXPERIENCE
// ==============================

$('experience-list').innerHTML = window.EXPERIENCE.map(j => `
    <article class="job">
        <div class="meta">${esc(j.period)}</div>
        <h3>${esc(j.organisation)}</h3>
        <div class="role">${esc(j.role)}</div>
        <p>${esc(j.description)}</p>

        ${j.link ? `
            <a href="${esc(safeUrl(j.link))}"
                style="display:inline-block;margin-top:10px;text-decoration:underline">
                ${esc(j.linkLabel)}
            </a>
        ` : ''}
    </article>
`).join('');


// ==============================
// FILM CARDS
// ==============================

function renderFilm(f, i, group) {

    const cat = [
        'Silent narrative short',
        'Short film',
        'Experimental film',
        'Film project'
    ].includes(f.category) ? 'narrative' : 'other';

    const thumb = safeUrl(
        f.thumbnail,
        `https://i.ytimg.com/vi/${encodeURIComponent(f.youtubeId)}/hqdefault.jpg`
    );

    return `
        <button class="film"
            data-group="${group}"
            data-index="${i}"
            data-cat="${cat}"
            aria-label="Watch ${esc(f.title)}">

            <div class="frame">
                <div class="fallback">${esc(f.title)}</div>

                <img loading="lazy"
                    src="${esc(thumb)}"
                    alt=""
                    onerror="this.remove()">

                <span class="play">▶</span>
            </div>

            <h3>${esc(f.title)}</h3>

            <div class="meta">
                ${esc(f.category)}
                ${f.role ? ' · ' + esc(f.role) : ''}
            </div>

            ${f.description
                ? `<p class="desc">${esc(f.description)}</p>`
                : ''}

        </button>
    `;
}


// ==============================
// FILMS & PODCASTS
// ==============================

$('films').innerHTML = films
    .map((f, i) => renderFilm(f, i, 'films'))
    .join('');

$('pods').innerHTML = podcasts
    .map((f, i) => renderFilm(f, i, 'pods'))
    .join('');


// ==============================
// INSTAGRAM REELS
// ==============================

$('reels').innerHTML = reels.map((r, i) => `
    <a class="reel"
        href="${esc(safeUrl(r.url))}"
        target="_blank"
        rel="noopener">

        <div class="reel-art${r.thumbnail ? ' has-cover' : ''}">

            <span class="eyebrow">
                ${String(i + 1).padStart(2, '0')} / Instagram
            </span>

            <strong>${esc(r.brand)}</strong>

            ${r.thumbnail ? `
                <img src="${esc(safeUrl(r.thumbnail, ''))}"
                    alt=""
                    loading="lazy"
                    onerror="this.parentElement.classList.remove('has-cover');this.remove()">
            ` : ''}

            <span class="arrow">▶ ↗</span>

        </div>

        <h3>${esc(r.title)}</h3>

        <div class="meta">
            ${esc(r.role || 'Watch original post')}
        </div>

    </a>
`).join('');


// ==============================
// VIDEO PLAYER
// ==============================

const dialog = $('player');
const video = $('video');

document.querySelectorAll('.film').forEach(b => {

    b.addEventListener('click', () => {

        const f = (
            b.dataset.group === 'films'
                ? films
                : podcasts
        )[Number(b.dataset.index)];

        $('film-title').textContent = f.title;

        $('film-desc').textContent = [
            f.description,
            f.role
        ].filter(Boolean).join(' · ');

        $('film-credits').textContent = f.credits || '';

        const id = encodeURIComponent(f.youtubeId);

        $('film-link').href = 'https://youtu.be/' + id;

        video.innerHTML = `
            <iframe
                src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1"
                title="${esc(f.title)}"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
                referrerpolicy="strict-origin-when-cross-origin">
            </iframe>
        `;

        dialog.showModal();

    });

});


// Close video player

dialog.querySelector('.close').onclick = () => dialog.close();

dialog.addEventListener('close', () => {
    video.replaceChildren();
});

dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close();
});


// ==============================
// FILM CATEGORY FILTERS
// ==============================

document.querySelectorAll('[data-filter]').forEach(b => {

    b.addEventListener('click', () => {

        document.querySelectorAll('[data-filter]').forEach(x => {
            x.setAttribute('aria-pressed', String(x === b));
        });

        document.querySelectorAll('#films .film').forEach(x => {
            x.hidden =
                b.dataset.filter !== 'all' &&
                x.dataset.cat !== b.dataset.filter;
        });

    });

});
