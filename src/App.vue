<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'

const isDark = ref(false)
const showContact = ref(false)
const copied = ref(false)
const activeFilter = ref('Tous')
const activeSection = ref('accueil')

const filters = ['Tous', 'Web', 'Mobile', 'Design']
const projects = [
    { title: 'Luma Finance', type: 'Web', year: '2024', description: 'Plateforme de suivi budgétaire pensée pour rendre les finances personnelles plus claires.', color: 'violet', icon: '↗' },
    { title: 'Mosaic Studio', type: 'Design', year: '2024', description: 'Identité et site vitrine d’un studio créatif, entre rigueur éditoriale et mouvement.', color: 'orange', icon: '✦' },
    { title: 'Noma', type: 'Mobile', year: '2023', description: 'Application de découvertes locales qui fait de chaque sortie une expérience singulière.', color: 'blue', icon: '⌁' },
]

const visibleProjects = computed(() =>
    activeFilter.value === 'Tous' ? projects : projects.filter((project) => project.type === activeFilter.value),
)

function scrollTo(section: string) {
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    activeSection.value = section
}

async function copyEmail() {
    await navigator.clipboard?.writeText('hello@julienmartin.fr')
    copied.value = true
    window.setTimeout(() => (copied.value = false), 1800)
}

function handleScroll() {
    const sections = ['accueil', 'parcours', 'projets', 'contact']
    const current = sections.findLast((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? 1) < 180)
    if (current) activeSection.value = current
}

onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
    <main :class="{ 'dark-theme': isDark }">
        <header class="topbar">
            <button class="brand" aria-label="Retour à l'accueil" @click="scrollTo('accueil')">JM<span>.</span></button>
            <nav aria-label="Navigation principale">
                <button
                    v-for="item in [{ label: 'Accueil', id: 'accueil' }, { label: 'Parcours', id: 'parcours' }, { label: 'Projets', id: 'projets' }]"
                    :key="item.id" :class="{ active: activeSection === item.id }" @click="scrollTo(item.id)">
                    {{ item.label }}
                </button>
            </nav>
            <div class="header-actions">
                <button class="theme-toggle" :aria-label="isDark ? 'Activer le thème clair' : 'Activer le thème sombre'"
                    @click="isDark = !isDark">{{ isDark ? '☀' : '◐' }}</button>
                <button class="contact-button" @click="showContact = true">Me contacter <span>↗</span></button>
            </div>
        </header>

        <section id="accueil" class="hero section">
            <div class="hero-copy reveal">
                <p class="eyebrow"><span></span> Disponible pour de nouveaux projets</p>
                <h1>Je crée des expériences <em>numériques</em> qui comptent.</h1>
                <p class="intro">Designer et développeur front-end basé à Lyon. Je transforme les idées ambitieuses en
                    produits simples, beaux et utiles.</p>
                <div class="hero-actions">
                    <button class="primary-button" @click="scrollTo('projets')">Voir mes projets <span>↓</span></button>
                    <button class="text-button" @click="showContact = true">Parlons de votre projet
                        <span>↗</span></button>
                </div>
            </div>
            <div class="hero-art" aria-hidden="true">
                <div class="orbit orbit-one"></div>
                <div class="orbit orbit-two"></div>
                <div class="portrait">
                    <div class="face"><span class="eye left"></span><span class="eye right"></span><span
                            class="smile"></span></div>
                </div>
                <div class="floating-tag tag-one">UI / UX</div>
                <div class="floating-tag tag-two">Front-end</div>
                <div class="scribble">✳</div>
            </div>
            <div class="scroll-hint">DÉFILER POUR EXPLORER <span>↓</span></div>
        </section>

        <section id="parcours" class="section journey">
            <div class="section-heading">
                <p class="number">01 / PARCOURS</p>
                <h2>Un parcours guidé par la curiosité.</h2>
            </div>
            <div class="journey-grid">
                <p class="journey-intro">Depuis plus de 6 ans, je navigue entre design et technologie pour construire
                    des interfaces qui ont du sens.</p>
                <div class="timeline">
                    <article>
                        <p>2022 — AUJOURD'HUI</p>
                        <h3>Freelance · Designer & développeur</h3><span>J'accompagne des équipes et des marques de
                            l'idée à la mise en ligne.</span>
                    </article>
                    <article>
                        <p>2020 — 2022</p>
                        <h3>Studio Dune · Product designer</h3><span>Conception d'expériences digitales pour des acteurs
                            culturels et engagés.</span>
                    </article>
                    <article>
                        <p>2017 — 2020</p>
                        <h3>GobelinS · Design interactif</h3><span>Apprentissage du design, de l'image et des usages
                            numériques.</span>
                    </article>
                </div>
            </div>
            <div class="skills"><span>Figma</span><span>Vue.js</span><span>Direction
                    artistique</span><span>Prototypage</span><span>Motion design</span></div>
        </section>

        <section id="projets" class="section work">
            <div class="projects-top">
                <div class="section-heading">
                    <p class="number">02 / SÉLECTION</p>
                    <h2>Quelques projets<br />récents.</h2>
                </div>
                <div class="filters"><button v-for="filter in filters" :key="filter"
                        :class="{ selected: activeFilter === filter }" @click="activeFilter = filter">{{ filter
                        }}</button></div>
            </div>
            <div class="project-grid">
                <article v-for="project in visibleProjects" :key="project.title" class="project-card" tabindex="0">
                    <div class="project-visual" :class="project.color"><span class="visual-mark">{{ project.icon
                    }}</span><span class="visual-name">{{ project.title.split(' ')[0] }}</span>
                        <div class="visual-shape"></div>
                    </div>
                    <div class="project-info">
                        <div>
                            <p>{{ project.type }} · {{ project.year }}</p>
                            <h3>{{ project.title }}</h3><span>{{ project.description }}</span>
                        </div><button aria-label="Voir le projet">↗</button>
                    </div>
                </article>
            </div>
            <button class="all-projects" @click="activeFilter = 'Tous'">Tous les projets <span>→</span></button>
        </section>

        <section id="contact" class="section contact-section">
            <p class="number">03 / CONTACT</p>
            <h2>Une idée en tête ?<br /><em>Faisons-la vivre.</em></h2>
            <button class="big-email" @click="copyEmail">{{ copied ? 'Email copié !' : 'hello@julienmartin.fr' }}
                <span>↗</span></button>
            <footer><span>© 2024 JULIEN MARTIN</span><span>FAIT AVEC SOIN À LYON</span>
                <div><a href="#">LinkedIn</a><a href="#">Instagram</a></div>
            </footer>
        </section>

        <Transition name="fade">
            <div v-if="showContact" class="modal-backdrop" @click.self="showContact = false">
                <section class="contact-modal" role="dialog" aria-modal="true" aria-label="Me contacter"><button
                        class="close" aria-label="Fermer" @click="showContact = false">×</button>
                    <p class="number">PRENONS CONTACT</p>
                    <h2>Parlons de votre prochaine idée.</h2><a
                        href="mailto:hello@julienmartin.fr">hello@julienmartin.fr</a><button class="copy-button"
                        @click="copyEmail">{{ copied ? 'Copié !' : 'Copier l’adresse' }}</button>
                </section>
            </div>
        </Transition>
    </main>
</template>
