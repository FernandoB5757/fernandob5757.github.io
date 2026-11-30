import Preset from './default'

// Imported at build time through `primevue.importTheme` in nuxt.config.ts.
// Passing the theme via `primevue.options.theme` instead would serialize the
// whole resolved preset into the public runtime config (~110 KB of inline HTML).
export default {
    preset: Preset,
    options: {
        darkModeSelector: '.dark-mode',
        cssLayer: {
            name: 'primevue',
            order: 'tailwind-base, primevue, tailwind-utilities'
        }
    }
}
