(() => {
    // Resolve data paths from the site root, including on nested pages or GitHub Pages.
    const siteRoot = new URL('../', document.currentScript.src);
    const element = (tag, className, text) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    };
    const resolveUrl = (value) => {
        if (!value || !value.trim()) return null;
        try {
            const url = new URL(value, siteRoot);
            return ['https:', 'http:'].includes(url.protocol) ? url : null;
        } catch {
            return null;
        }
    };
    const link = (label, url) => {
        const anchor = element('a', 'cta-button', label);
        anchor.href = url.href;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        return anchor;
    };
    const youtubeEmbed = (url) => {
        const host = url.hostname.replace(/^www\./, '');
        let id;
        if (host === 'youtu.be') id = url.pathname.slice(1);
        if (['youtube.com', 'youtube-nocookie.com'].includes(host)) {
            id = url.pathname.startsWith('/embed/') ? url.pathname.split('/')[2] : url.searchParams.get('v');
        }
        return id && /^[\w-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    };
    const mediaDate = (entry) => {
        if (!entry.Date) return -Infinity;
        const timestamp = entry.Date instanceof Date ? entry.Date.getTime() : Date.parse(entry.Date);
        return Number.isNaN(timestamp) ? -Infinity : timestamp;
    };
    const renderMedia = (project) => {
        const gallery = element('div', 'project-embed media-carousel compact-media');
        gallery.setAttribute('aria-label', `${project.Name} media gallery`);
        const stage = element('div', 'media-stage');
        gallery.append(stage);
        // Sort a copy so equal dates and undated entries keep their source order.
        const entries = [...(project.Media || [])].sort((a, b) => {
            const first = mediaDate(a);
            const second = mediaDate(b);
            return first === second ? 0 : second - first;
        });
        for (const [index, entry] of entries.entries()) {
            const url = resolveUrl(entry.Src);
            if (!url) continue;
            const slide = element('div', `embed-wrap media-slide${stage.children.length ? '' : ' is-active'}`);
            slide.dataset.mediaTitle = entry.Title || `${project.Name} — ${entry.Type === 'Image' ? 'Image' : 'Video'} ${index + 1}`;
            let media;
            if (entry.Type === 'Image') {
                media = element('img', 'project-image');
                media.alt = entry.Title ? `${project.Name} — ${entry.Title}` : `${project.Name} — image ${index + 1}`;
                media.loading = 'lazy';
            } else {
                const embed = youtubeEmbed(url);
                media = element(embed ? 'iframe' : 'video', 'project-video');
                if (embed) {
                    url.href = embed;
                    media.title = slide.dataset.mediaTitle;
                    media.loading = 'lazy';
                    media.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';
                    media.allowFullscreen = true;
                    media.referrerPolicy = 'strict-origin-when-cross-origin';
                } else {
                    media.controls = true;
                    media.preload = 'none';
                }
            }
            media.src = url.href;
            slide.append(media);
            stage.append(slide);
        }
        if (!stage.children.length) return null;
        if (stage.children.length > 1) {
            const controls = element('div', 'media-controls');
            const previous = element('button', 'media-button media-prev', '‹');
            const next = element('button', 'media-button media-next', '›');
            previous.type = next.type = 'button';
            previous.setAttribute('aria-label', 'Previous media');
            next.setAttribute('aria-label', 'Next media');
            const caption = element('p', 'media-caption');
            caption.setAttribute('aria-live', 'polite');
            controls.append(previous, caption, next);
            gallery.append(controls);
        }
        return gallery;
    };
    const renderCard = (project) => {
        const card = element('article', 'project-card');
        card.id = project.ID.replace(/^projects:/, '');
        const header = element('div', 'project-header');
        const heading = element('div');
        heading.append(element('h4', '', project.Name));
        const engines = project.Engine || [];
        heading.append(element('p', 'project-subtitle', [project.Team === 1 ? 'Solo' : project.Team ? `Team of ${project.Team}` : '', ...engines].filter(Boolean).join(' | ')));
        header.append(heading);
        const dates = project['Project Date'];
        if (dates?.Start instanceof Date && !Number.isNaN(dates.Start.getTime())) {
            const start = dates.Start.getFullYear();
            const end = dates.End instanceof Date ? dates.End.getFullYear() : null;
            header.append(element('span', 'project-year', end && end !== start ? `${start}–${end}` : String(start)));
        }
        card.append(header);
        if (project.Description?.trim()) card.append(element('p', 'project-description', project.Description));
        for (const role of project.Roles || []) {
            if (role.Title) card.append(element('p', 'project-description', `${role.Title}${role.Description ? `: ${role.Description}` : ''}`));
        }
        const body = element('div', 'project-body');
        const gallery = renderMedia(project);
        if (gallery) body.append(gallery);
        const actions = element('div', 'project-actions');
        const tags = element('div', 'project-tags');
        for (const tag of new Set([...engines, ...(project.Tags || [])])) {
            if (tag === 'Highlight') continue;
            const school = schools.find((school) => school.ID === tag);
            tags.append(element('span', 'tag', school ? school.Name : tag));
        }
        actions.append(tags);
        for (const entry of project.Links || []) {
            const url = resolveUrl(entry.Href);
            if (url) actions.append(link(entry.Name || 'View project', url));
        }
        body.append(actions);
        card.append(body);
        return card;
    };
    const about = document.getElementById('about-content');
    if (about) {
        for (const part of aboutMe) {
            if (typeof part === 'string') about.append(document.createTextNode(part));
            else if (part.Type === 'New Line') about.append(element('br'));
            else if (part.Type === 'Link') {
                const url = resolveUrl(part.Href);
                if (url) {
                    const anchor = link(part['Display Text'], url);
                    anchor.className = '';
                    about.append(anchor);
                }
            }
        }
    }
    const highlights = document.getElementById('highlight-projects');
    if (highlights) {
        const newestMediaDate = (project) => (project.Media || []).reduce(
            (latest, entry) => Math.max(latest, mediaDate(entry)), -Infinity
        );
        const isMod = (project) => project.Tags?.includes('Mod') ? 1 : 0;
        const featured = projects.filter((project) => project.Tags?.includes('Highlight')).sort((a, b) => {
            const groupOrder = isMod(a) - isMod(b);
            if (groupOrder) return groupOrder;
            const first = newestMediaDate(a);
            const second = newestMediaDate(b);
            return first === second ? 0 : second - first;
        });
        const cards = featured.map(renderCard);
        highlights.replaceChildren();
        highlights.setAttribute('aria-roledescription', 'carousel');
        const stage = element('div', 'highlight-stage');
        stage.append(...cards);
        const controls = element('div', 'media-controls highlight-controls');
        const previous = element('button', 'highlight-button', '←Previous');
        const next = element('button', 'highlight-button', 'Next→');
        previous.type = next.type = 'button';
        previous.setAttribute('aria-label', 'Previous highlighted project');
        next.setAttribute('aria-label', 'Next highlighted project');
        const caption = element('p', 'media-caption');
        caption.setAttribute('aria-live', 'polite');
        controls.append(previous, caption, next);
        const indicators = element('div', 'highlight-indicators');
        indicators.setAttribute('role', 'group');
        indicators.setAttribute('aria-label', 'Choose a highlighted project');
        const dots = featured.map((project, index) => {
            const dot = element('button', 'highlight-indicator');
            dot.type = 'button';
            dot.setAttribute('aria-label', `Show ${project.Name}`);
            dot.title = project.Name;
            dot.addEventListener('click', () => {
                activeIndex = index;
                update();
            });
            return dot;
        });
        indicators.append(...dots);
        highlights.append(controls, stage, indicators);
        let activeIndex = Math.max(0, cards.findIndex((card) => `#${card.id}` === location.hash));
        const update = () => {
            cards.forEach((card, index) => {
                const inactive = index !== activeIndex;
                if (inactive && !card.hidden) {
                    card.querySelectorAll('video').forEach((video) => video.pause());
                    // Unload playing YouTube embeds when their project leaves view.
                    card.querySelectorAll('iframe').forEach((frame) => { frame.src = frame.src; });
                }
                card.hidden = inactive;
                card.setAttribute('role', 'group');
                card.setAttribute('aria-roledescription', 'slide');
                card.setAttribute('aria-label', `${index + 1} of ${cards.length}`);
            });
            dots.forEach((dot, index) => dot.setAttribute('aria-pressed', String(index === activeIndex)));
            caption.textContent = cards.length ? `Project ${activeIndex + 1} of ${cards.length} · ${featured[activeIndex].Name}` : 'No highlighted projects';
            previous.disabled = next.disabled = cards.length < 2;
        };
        const show = (direction) => {
            if (!cards.length) return;
            activeIndex = (activeIndex + direction + cards.length) % cards.length;
            update();
        };
        previous.addEventListener('click', () => show(-1));
        next.addEventListener('click', () => show(1));
        const revealHash = () => {
            const index = cards.findIndex((card) => `#${card.id}` === location.hash);
            if (index !== -1) {
                activeIndex = index;
                update();
                cards[index].scrollIntoView();
            }
        };
        window.addEventListener('hashchange', revealHash);
        update();
    }
    const catalog = document.getElementById('project-catalog');
    if (catalog) catalog.replaceChildren(...projects.map(renderCard));
    // Cards are present before media.js initializes the carousels.
    if (location.hash) {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        target?.scrollIntoView();
    }
})();
