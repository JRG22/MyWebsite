import { computed, onMounted, onUnmounted, ref } from 'vue';
const isDark = ref(false);
const showContact = ref(false);
const copied = ref(false);
const activeFilter = ref('Tous');
const activeSection = ref('accueil');
const filters = ['Tous', 'Web', 'Mobile', 'Design'];
const projects = [
    { title: 'Luma Finance', type: 'Web', year: '2024', description: 'Plateforme de suivi budgétaire pensée pour rendre les finances personnelles plus claires.', color: 'violet', icon: '↗' },
    { title: 'Mosaic Studio', type: 'Design', year: '2024', description: 'Identité et site vitrine d’un studio créatif, entre rigueur éditoriale et mouvement.', color: 'orange', icon: '✦' },
    { title: 'Noma', type: 'Mobile', year: '2023', description: 'Application de découvertes locales qui fait de chaque sortie une expérience singulière.', color: 'blue', icon: '⌁' },
];
const visibleProjects = computed(() => activeFilter.value === 'Tous' ? projects : projects.filter((project) => project.type === activeFilter.value));
function scrollTo(section) {
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    activeSection.value = section;
}
async function copyEmail() {
    await navigator.clipboard?.writeText('hello@julienmartin.fr');
    copied.value = true;
    window.setTimeout(() => (copied.value = false), 1800);
}
function handleScroll() {
    const sections = ['accueil', 'parcours', 'projets', 'contact'];
    const current = sections.findLast((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? 1) < 180);
    if (current)
        activeSection.value = current;
}
onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }));
onUnmounted(() => window.removeEventListener('scroll', handleScroll));
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
__VLS_asFunctionalElement1(__VLS_intrinsics.main, __VLS_intrinsics.main)({
    ...{ class: ({ 'dark-theme': __VLS_ctx.isDark }) },
});
/** @type {__VLS_StyleScopedClasses['dark-theme']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.header, __VLS_intrinsics.header)({
    ...{ class: "topbar" },
});
/** @type {__VLS_StyleScopedClasses['topbar']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.scrollTo('accueil');
            // @ts-ignore
            [isDark, scrollTo,];
        } },
    ...{ class: "brand" },
    'aria-label': "Retour à l'accueil",
});
/** @type {__VLS_StyleScopedClasses['brand']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.nav, __VLS_intrinsics.nav)({
    'aria-label': "Navigation principale",
});
for (const [item] of __VLS_vFor(([{ label: 'Accueil', id: 'accueil' }, { label: 'Parcours', id: 'parcours' }, { label: 'Projets', id: 'projets' }]))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.scrollTo(item.id);
                // @ts-ignore
                [scrollTo,];
            } },
        key: (item.id),
        ...{ class: ({ active: __VLS_ctx.activeSection === item.id }) },
    });
    /** @type {__VLS_StyleScopedClasses['active']} */ ;
    (item.label);
    // @ts-ignore
    [activeSection,];
}
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "header-actions" },
});
/** @type {__VLS_StyleScopedClasses['header-actions']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.isDark = !__VLS_ctx.isDark;
            // @ts-ignore
            [isDark, isDark,];
        } },
    ...{ class: "theme-toggle" },
    'aria-label': (__VLS_ctx.isDark ? 'Activer le thème clair' : 'Activer le thème sombre'),
});
/** @type {__VLS_StyleScopedClasses['theme-toggle']} */ ;
(__VLS_ctx.isDark ? '☀' : '◐');
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.showContact = true;
            // @ts-ignore
            [isDark, isDark, showContact,];
        } },
    ...{ class: "contact-button" },
});
/** @type {__VLS_StyleScopedClasses['contact-button']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
    id: "accueil",
    ...{ class: "hero section" },
});
/** @type {__VLS_StyleScopedClasses['hero']} */ ;
/** @type {__VLS_StyleScopedClasses['section']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "hero-copy reveal" },
});
/** @type {__VLS_StyleScopedClasses['hero-copy']} */ ;
/** @type {__VLS_StyleScopedClasses['reveal']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "eyebrow" },
});
/** @type {__VLS_StyleScopedClasses['eyebrow']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.h1, __VLS_intrinsics.h1)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.em, __VLS_intrinsics.em)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "intro" },
});
/** @type {__VLS_StyleScopedClasses['intro']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "hero-actions" },
});
/** @type {__VLS_StyleScopedClasses['hero-actions']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.scrollTo('projets');
            // @ts-ignore
            [scrollTo,];
        } },
    ...{ class: "primary-button" },
});
/** @type {__VLS_StyleScopedClasses['primary-button']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.showContact = true;
            // @ts-ignore
            [showContact,];
        } },
    ...{ class: "text-button" },
});
/** @type {__VLS_StyleScopedClasses['text-button']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "hero-art" },
    'aria-hidden': "true",
});
/** @type {__VLS_StyleScopedClasses['hero-art']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "orbit orbit-one" },
});
/** @type {__VLS_StyleScopedClasses['orbit']} */ ;
/** @type {__VLS_StyleScopedClasses['orbit-one']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "orbit orbit-two" },
});
/** @type {__VLS_StyleScopedClasses['orbit']} */ ;
/** @type {__VLS_StyleScopedClasses['orbit-two']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "portrait" },
});
/** @type {__VLS_StyleScopedClasses['portrait']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "face" },
});
/** @type {__VLS_StyleScopedClasses['face']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "eye left" },
});
/** @type {__VLS_StyleScopedClasses['eye']} */ ;
/** @type {__VLS_StyleScopedClasses['left']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "eye right" },
});
/** @type {__VLS_StyleScopedClasses['eye']} */ ;
/** @type {__VLS_StyleScopedClasses['right']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "smile" },
});
/** @type {__VLS_StyleScopedClasses['smile']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "floating-tag tag-one" },
});
/** @type {__VLS_StyleScopedClasses['floating-tag']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-one']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "floating-tag tag-two" },
});
/** @type {__VLS_StyleScopedClasses['floating-tag']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-two']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "scribble" },
});
/** @type {__VLS_StyleScopedClasses['scribble']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "scroll-hint" },
});
/** @type {__VLS_StyleScopedClasses['scroll-hint']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
    id: "parcours",
    ...{ class: "section journey" },
});
/** @type {__VLS_StyleScopedClasses['section']} */ ;
/** @type {__VLS_StyleScopedClasses['journey']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "section-heading" },
});
/** @type {__VLS_StyleScopedClasses['section-heading']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "number" },
});
/** @type {__VLS_StyleScopedClasses['number']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "journey-grid" },
});
/** @type {__VLS_StyleScopedClasses['journey-grid']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "journey-intro" },
});
/** @type {__VLS_StyleScopedClasses['journey-intro']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "timeline" },
});
/** @type {__VLS_StyleScopedClasses['timeline']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.article, __VLS_intrinsics.article)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.article, __VLS_intrinsics.article)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.article, __VLS_intrinsics.article)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "skills" },
});
/** @type {__VLS_StyleScopedClasses['skills']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
    id: "projets",
    ...{ class: "section work" },
});
/** @type {__VLS_StyleScopedClasses['section']} */ ;
/** @type {__VLS_StyleScopedClasses['work']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "projects-top" },
});
/** @type {__VLS_StyleScopedClasses['projects-top']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "section-heading" },
});
/** @type {__VLS_StyleScopedClasses['section-heading']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "number" },
});
/** @type {__VLS_StyleScopedClasses['number']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.br)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "filters" },
});
/** @type {__VLS_StyleScopedClasses['filters']} */ ;
for (const [filter] of __VLS_vFor((__VLS_ctx.filters))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.activeFilter = filter;
                // @ts-ignore
                [filters, activeFilter,];
            } },
        key: (filter),
        ...{ class: ({ selected: __VLS_ctx.activeFilter === filter }) },
    });
    /** @type {__VLS_StyleScopedClasses['selected']} */ ;
    (filter);
    // @ts-ignore
    [activeFilter,];
}
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "project-grid" },
});
/** @type {__VLS_StyleScopedClasses['project-grid']} */ ;
for (const [project] of __VLS_vFor((__VLS_ctx.visibleProjects))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.article, __VLS_intrinsics.article)({
        key: (project.title),
        ...{ class: "project-card" },
        tabindex: "0",
    });
    /** @type {__VLS_StyleScopedClasses['project-card']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "project-visual" },
        ...{ class: (project.color) },
    });
    /** @type {__VLS_StyleScopedClasses['project-visual']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "visual-mark" },
    });
    /** @type {__VLS_StyleScopedClasses['visual-mark']} */ ;
    (project.icon);
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "visual-name" },
    });
    /** @type {__VLS_StyleScopedClasses['visual-name']} */ ;
    (project.title.split(' ')[0]);
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "visual-shape" },
    });
    /** @type {__VLS_StyleScopedClasses['visual-shape']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "project-info" },
    });
    /** @type {__VLS_StyleScopedClasses['project-info']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({});
    (project.type);
    (project.year);
    __VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({});
    (project.title);
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    (project.description);
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        'aria-label': "Voir le projet",
    });
    // @ts-ignore
    [visibleProjects,];
}
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.activeFilter = 'Tous';
            // @ts-ignore
            [activeFilter,];
        } },
    ...{ class: "all-projects" },
});
/** @type {__VLS_StyleScopedClasses['all-projects']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
    id: "contact",
    ...{ class: "section contact-section" },
});
/** @type {__VLS_StyleScopedClasses['section']} */ ;
/** @type {__VLS_StyleScopedClasses['contact-section']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "number" },
});
/** @type {__VLS_StyleScopedClasses['number']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.br)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.em, __VLS_intrinsics.em)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (__VLS_ctx.copyEmail) },
    ...{ class: "big-email" },
});
/** @type {__VLS_StyleScopedClasses['big-email']} */ ;
(__VLS_ctx.copied ? 'Email copié !' : 'hello@julienmartin.fr');
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.footer, __VLS_intrinsics.footer)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
__VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
    href: "#",
});
__VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
    href: "#",
});
let __VLS_0;
/** @ts-ignore @type {typeof __VLS_components.Transition | typeof __VLS_components.Transition} */
Transition;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    name: "fade",
}));
const __VLS_2 = __VLS_1({
    name: "fade",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const { default: __VLS_5 } = __VLS_3.slots;
if (__VLS_ctx.showContact) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ onClick: (...[$event]) => {
                if (!(__VLS_ctx.showContact))
                    return;
                __VLS_ctx.showContact = false;
                // @ts-ignore
                [showContact, showContact, copyEmail, copied,];
            } },
        ...{ class: "modal-backdrop" },
    });
    /** @type {__VLS_StyleScopedClasses['modal-backdrop']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        ...{ class: "contact-modal" },
        role: "dialog",
        'aria-modal': "true",
        'aria-label': "Me contacter",
    });
    /** @type {__VLS_StyleScopedClasses['contact-modal']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (...[$event]) => {
                if (!(__VLS_ctx.showContact))
                    return;
                __VLS_ctx.showContact = false;
                // @ts-ignore
                [showContact,];
            } },
        ...{ class: "close" },
        'aria-label': "Fermer",
    });
    /** @type {__VLS_StyleScopedClasses['close']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "number" },
    });
    /** @type {__VLS_StyleScopedClasses['number']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
        href: "mailto:hello@julienmartin.fr",
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (__VLS_ctx.copyEmail) },
        ...{ class: "copy-button" },
    });
    /** @type {__VLS_StyleScopedClasses['copy-button']} */ ;
    (__VLS_ctx.copied ? 'Copié !' : 'Copier l’adresse');
}
// @ts-ignore
[copyEmail, copied,];
var __VLS_3;
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
