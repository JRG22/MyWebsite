<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { copyCv, initialCv, type CvData, type Entry } from './cv'

const storageKey = 'cv-template-v1'

function loadCv(): CvData {
  try {
    const saved = localStorage.getItem(storageKey)
    if (!saved) return copyCv(initialCv)
    const parsed = JSON.parse(saved) as CvData
    if (
      typeof parsed.name === 'string' &&
      typeof parsed.role === 'string' &&
      typeof parsed.email === 'string' &&
      typeof parsed.phone === 'string' &&
      typeof parsed.location === 'string' &&
      typeof parsed.website === 'string' &&
      typeof parsed.summary === 'string' &&
      Array.isArray(parsed.experience) && Array.isArray(parsed.education) &&
      Array.isArray(parsed.skills) && Array.isArray(parsed.languages)
    ) return parsed
  } catch {
    // The template remains usable if browser storage is unavailable.
  }
  return copyCv(initialCv)
}

const cv = ref<CvData>(loadCv())
const draft = ref<CvData>(copyCv(cv.value))
const editor = ref<HTMLDialogElement | null>(null)
const status = ref('')
const profileFields = [
  { key: 'name', label: 'Full name' },
  { key: 'role', label: 'Professional title' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'location', label: 'Location' },
  { key: 'website', label: 'Website or LinkedIn' },
] as const
const entryGroups = [
  { key: 'experience', label: 'Experience' },
  { key: 'education', label: 'Education' },
] as const

async function openEditor() {
  draft.value = copyCv(cv.value)
  editor.value?.showModal()
  await nextTick()
  editor.value?.querySelector('input')?.focus()
}

function saveEditor() {
  cv.value = copyCv(draft.value)
  try {
    localStorage.setItem(storageKey, JSON.stringify(cv.value))
    status.value = 'Changes saved on this device.'
  } catch {
    status.value = 'Changes applied for this session. Browser storage is unavailable.'
  }
  editor.value?.close()
}

function addEntry(group: 'experience' | 'education') {
  const entry: Entry = { title: '', organization: '', period: '', description: '' }
  draft.value[group].push(entry)
}

function printCv() {
  window.print()
}
</script>

<template>
  <div class="site">
    <header class="toolbar">
      <div class="toolbar-inner">
        <div class="brand">
          <span class="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M6 3.5h8l4 4V20.5H6z" stroke-linejoin="round" />
              <path d="M14 3.5v4.5h4M9 12h6M9 15.5h6" stroke-linecap="round" />
            </svg>
          </span>
          <span>CV Template</span>
        </div>
        <div class="toolbar-actions">
          <button class="button button-outline" type="button" @click="openEditor">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <path d="m4 20 4.5-1 11-11a2.1 2.1 0 0 0-3-3l-11 11zM14.5 7l3 3" stroke-linejoin="round" />
            </svg>
            Edit details
          </button>
          <button class="button button-primary" type="button" @click="printCv">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <path d="M7 8V3.5h10V8M7 17H4V9h16v8h-3M7 14h10v6.5H7zM16.5 11h1" stroke-linejoin="round" stroke-linecap="round" />
            </svg>
            Print / PDF
          </button>
        </div>
      </div>
    </header>

    <main class="workspace">
      <article class="cv-sheet" aria-label="Curriculum vitae">
        <header class="identity">
          <p class="document-label"><span></span> Curriculum vitae</p>
          <h1>{{ cv.name || 'Your Name' }}</h1>
          <p class="role">{{ cv.role || 'Your professional title' }}</p>
          <div class="contact-list">
            <span v-if="cv.email" class="contact-item">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
              <a :href="'mailto:' + cv.email">{{ cv.email }}</a>
            </span>
            <span v-if="cv.phone" class="contact-item">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5 4 5c-1 6 8 15 14 15l2-3-4-3-2 2c-3-1-5-3-6-6l2-2z" /></svg>
              {{ cv.phone }}
            </span>
            <span v-if="cv.location" class="contact-item">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 1 1 14 0Z" /><circle cx="12" cy="9" r="2.3" /></svg>
              {{ cv.location }}
            </span>
            <span v-if="cv.website" class="contact-item">{{ cv.website }}</span>
          </div>
        </header>

        <div class="cv-body">
          <section v-if="cv.summary" class="profile-section">
            <h2>Profile</h2>
            <p>{{ cv.summary }}</p>
          </section>

          <div class="content-grid">
            <div class="main-column">
              <section v-if="cv.experience.length" class="cv-section">
                <h2>Experience</h2>
                <div class="section-rule"></div>
                <article v-for="(entry, index) in cv.experience" :key="index" class="entry">
                  <p v-if="entry.period" class="period">{{ entry.period }}</p>
                  <h3>{{ entry.title }}</h3>
                  <p v-if="entry.organization" class="organization">{{ entry.organization }}</p>
                  <p v-if="entry.description" class="description">{{ entry.description }}</p>
                </article>
              </section>

              <section v-if="cv.education.length" class="cv-section">
                <h2>Education</h2>
                <div class="section-rule"></div>
                <article v-for="(entry, index) in cv.education" :key="index" class="entry">
                  <p v-if="entry.period" class="period">{{ entry.period }}</p>
                  <h3>{{ entry.title }}</h3>
                  <p v-if="entry.organization" class="organization">{{ entry.organization }}</p>
                  <p v-if="entry.description" class="description">{{ entry.description }}</p>
                </article>
              </section>
            </div>

            <aside class="side-column">
              <section v-if="cv.skills.length" class="cv-section">
                <h2>Skills</h2>
                <div class="section-rule"></div>
                <ul class="skill-list">
                  <li v-for="(skill, index) in cv.skills" :key="index">{{ skill }}</li>
                </ul>
              </section>
              <section v-if="cv.languages.length" class="cv-section">
                <h2>Languages</h2>
                <div class="section-rule"></div>
                <ul class="language-list">
                  <li v-for="(language, index) in cv.languages" :key="index">{{ language }}</li>
                </ul>
              </section>
            </aside>
          </div>
        </div>
      </article>
      <p class="workspace-note" role="status">{{ status || 'Template · Edit the details to make this CV yours.' }}</p>
    </main>

    <dialog ref="editor" class="editor" aria-labelledby="editor-title">
      <form @submit.prevent="saveEditor">
        <div class="editor-header">
          <div>
            <h2 id="editor-title">Edit CV details</h2>
            <p>Changes are saved in this browser.</p>
          </div>
          <button class="close-button" type="button" aria-label="Close editor" @click="editor?.close()">×</button>
        </div>
        <div class="editor-content">
          <fieldset>
            <legend>Personal details</legend>
            <div class="field-grid">
              <label v-for="field in profileFields" :key="field.key">
                {{ field.label }}
                <input v-model="draft[field.key]" />
              </label>
            </div>
            <label>Profile<textarea v-model="draft.summary" rows="3"></textarea></label>
          </fieldset>
          <fieldset v-for="group in entryGroups" :key="group.key">
            <legend>{{ group.label }}</legend>
            <div v-for="(entry, index) in draft[group.key]" :key="index" class="edit-entry">
              <div class="entry-edit-header">
                <strong>Entry {{ index + 1 }}</strong>
                <button class="remove-button" type="button" @click="draft[group.key].splice(index, 1)">Remove</button>
              </div>
              <label>Title<input v-model="entry.title" /></label>
              <div class="field-grid">
                <label>Organization<input v-model="entry.organization" /></label>
                <label>Dates<input v-model="entry.period" /></label>
              </div>
              <label>Description<textarea v-model="entry.description" rows="2"></textarea></label>
            </div>
            <button class="button button-outline add-button" type="button" @click="addEntry(group.key)">Add entry</button>
          </fieldset>
          <fieldset v-for="group in ([{ key: 'skills', label: 'Skills' }, { key: 'languages', label: 'Languages' }] as const)" :key="group.key">
            <legend>{{ group.label }}</legend>
            <div v-for="(_, index) in draft[group.key]" :key="index" class="list-edit">
              <label>{{ group.label }} {{ index + 1 }}<input v-model="draft[group.key][index]" /></label>
              <button class="remove-button" type="button" @click="draft[group.key].splice(index, 1)">Remove</button>
            </div>
            <button class="button button-outline add-button" type="button" @click="draft[group.key].push('')">Add item</button>
          </fieldset>
        </div>
        <div class="editor-footer">
          <button class="button button-outline" type="button" @click="editor?.close()">Cancel</button>
          <button class="button button-primary" type="submit">Save changes</button>
        </div>
      </form>
    </dialog>
  </div>
</template>
