<template>
  <Drawer
    v-model:visible="localVisible"
    position="right"
    block-scroll
    class="!w-full !max-w-[52rem]"
    :pt="{ content: { class: '!pb-0' } }"
  >
    <template #header>
      <h3 class="text-2xl md:text-3xl font-bold leading-snug">
        {{ project.title }}
      </h3>
    </template>


    <!-- Full-size image (the card list uses the light *_thumb.webp). No width/height
         props on NuxtImg on purpose: they would make IPX resize/crop it. -->
    <Image :alt="project.image.alt" preview>
      <template #image>
        <NuxtImg :src="project.image.src"
          format="webp"
          :alt="project.image.alt"
          :img-attrs="{
            width: project.image.width,
            height: project.image.height,
            class: 'details-image',
            decoding: 'async'
          }"
        />
      </template>
      <template #preview="slotProps">
        <NuxtImg :src="project.image.src"
          format="webp"
          :alt="project.image.alt"
          :img-attrs="{
            style: slotProps.style,
            width: project.image.width,
            height: project.image.height
          }"
        />
      </template>
    </Image>

    <p class="mt-6 text-lg leading-8 font-normal">
      {{ project.description }}
    </p>

    <div class="flex flex-wrap items-end justify-between gap-4">
      <div class="info-list">
        <ul>
          <li>
            <strong>{{ t('dates.start') }} :</strong>
            <span>{{ formatDate(project.date.start) }}</span>
          </li>
          <li>
            <strong>{{ t('dates.end') }} :</strong>
            <span>
              {{ project.date.isCurrent ? t('dates.present') : (project.date.end ? formatDate(project.date.end) : '' ) }}
            </span>
          </li>
        </ul>
      </div>

      <Button
        v-if="project.url"
        :href="project.url"
        as="a"
        target="_blank"
        rel="noopener noreferrer"
        severity="primary"
        variant="text"
        raised
        role="link"
        :aria-label="$t('accessibility.viewproject')"
      >
        {{ t('view project') }} <Icon name="heroicons:arrow-right-circle" />
      </Button>

      <Button
        v-else
        rel="noopener"
        severity="primary"
        variant="text"
        raised
        role="contentinfo"
        :aria-label="$t('accessibility.viewproject')"
      >
        {{ t('Coming soon') }}
      </Button>
    </div>

    <div class="flex flex-wrap gap-2 mt-6">
      <Tag v-for="techId in project.technologies"
        :key="techId"
        :value="techId"
        rounded
        class="bg-primary-500/10 text-primary-600 dark:bg-primary-800/10 dark:text-primary-800"
      ></Tag>
    </div>

    <div v-if="project.highlights?.length" class="flex flex-wrap gap-2 mt-4">
      <span
        v-for="highlight in project.highlights"
        :key="highlight"
        class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium
               bg-green-500/10 text-green-700 dark:text-green-400"
      >
        <Icon name="heroicons:check-circle" class="text-sm" />
        {{ highlight }}
      </span>
    </div>

    <div v-if="project.patterns?.length" class="flex flex-wrap gap-2 mt-3">
      <span
        v-for="pattern in project.patterns"
        :key="pattern"
        class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium
               bg-violet-500/10 text-violet-700 dark:text-violet-400"
      >
        <Icon name="heroicons:cube" class="text-sm" />
        {{ pattern }}
      </span>
    </div>

    <hr class="my-8 border-primary-100 dark:border-black">

    <h4 class="text-xl font-bold">{{ t('description') }}</h4>
    <p class="section-content mt-4">
      {{ project.long_description }}
    </p>

    <h4 class="mt-8 text-xl font-bold">{{ t('contribution') }}</h4>
    <p class="section-content mt-4">
      {{ project.contribution }}
    </p>

    <div v-if="project.meta?.keywords?.length" class="flex flex-wrap gap-2 mt-6">
      <Tag v-for="keyword in project.meta.keywords"
        :key="keyword"
        :value="keyword"
        rounded
        class="bg-cyan-500/10 text-cyan-600 dark:bg-cyan-800/10 dark:text-cyan-800 hover:bg-cyan-500/5"
      ></Tag>
    </div>

    <div class="h-10" />
    <div ref="bottomSentinel" class="h-px" aria-hidden="true" />

    <!-- "More content below" hint: fades the bottom edge and offers a jump button
         until the end of the content is in view. -->
    <Transition name="fade">
      <div v-if="showMoreHint" class="scroll-hint">
        <button
          type="button"
          class="scroll-hint-button"
          :aria-label="t('accessibility.scrolldown')"
          @click="scrollDown"
        >
          <span class="text-xs font-medium">{{ t('scroll for more') }}</span>
          <Icon name="heroicons:chevron-double-down" class="text-base animate-bounce" />
        </button>
      </div>
    </Transition>

    <!-- Back-to-top once the reader is past the image -->
    <Transition name="fade">
      <button
        v-if="showTopButton"
        type="button"
        class="scroll-top-button"
        :aria-label="t('accessibility.scrolltop')"
        @click="scrollToTop"
      >
        <Icon name="heroicons:arrow-up" class="text-lg" />
      </button>
    </Transition>
  </Drawer>
</template>

<script setup lang="ts">
import type { ProjectI18n } from '@@/shared/types/project'

const props = defineProps<{
  project: ProjectI18n
  visible: boolean
}>()

const emit = defineEmits(['update:visible'])

const { locale,t } = useI18n()
// const { getTechnologyById } = useTechnologies()

const localVisible = computed({
  get: () => props.visible,
  set: (value) => emit('update:visible', value)
})

// Scroll hints. The drawer's content panel is the scroll container.
// - The "scroll for more" hint only shows before the reader starts scrolling
//   (and only if the content actually overflows).
// - The back-to-top button shows once they're a screen down.
const bottomSentinel = ref<HTMLElement | null>(null)
const showMoreHint = ref(false)
const showTopButton = ref(false)
let container: HTMLElement | null = null
let frame = 0

const scrollContainer = () =>
  bottomSentinel.value?.closest<HTMLElement>('.p-drawer-content') ?? null

const updateHints = () => {
  frame = 0
  if (!container) return
  const { scrollTop, scrollHeight, clientHeight } = container
  const overflows = scrollHeight - clientHeight > 40
  showMoreHint.value = overflows && scrollTop < 24
  showTopButton.value = scrollTop > clientHeight * 0.6
}

const onScroll = () => {
  if (!frame) frame = requestAnimationFrame(updateHints)
}

const detach = () => {
  container?.removeEventListener('scroll', onScroll)
  container = null
  if (frame) cancelAnimationFrame(frame)
  frame = 0
}

watch(bottomSentinel, () => {
  detach()
  container = scrollContainer()
  if (!container) return
  container.addEventListener('scroll', onScroll, { passive: true })
  updateHints()
}, { flush: 'post' })

onBeforeUnmount(detach)

const scrollDown = () => {
  const root = scrollContainer()
  root?.scrollBy({ top: root.clientHeight * 0.75, behavior: 'smooth' })
}

const scrollToTop = () => {
  scrollContainer()?.scrollTo({ top: 0, behavior: 'smooth' })
}

const formatDate = (dateString: string) => {

  let localeDate = locale.value == 'es' ? 'es-MX' : 'en-US';
  // Build the date in local time: `new Date('2026-04')` is parsed as UTC and
  // shows the previous month in timezones behind UTC.
  const [year = 0, month = 1] = dateString.split('-').map(Number)
  return new Date(year, month - 1, 1)
    .toLocaleDateString(localeDate, {
      year: 'numeric',
      month: 'long'
    })
}
</script>

<style scoped>
.p-image {
  @apply block w-full;
}

.info-list {
  @apply mt-6;
}

.info-list ul {
  @apply flex list-none flex-col;
}

.info-list strong {
  @apply font-semibold pr-2 mr-2;
}

.details-image {
  @apply w-full h-auto object-cover rounded-lg;
}

.section-content {
  @apply text-gray-700 dark:text-gray-300 whitespace-pre-line;
}

/* Sticks to the bottom of the drawer's scroll area; the negative margin keeps it
   from adding height to the content. */
.scroll-hint {
  @apply pointer-events-none sticky bottom-0 -mx-5 mt-[-7rem] flex h-28 items-end justify-center pb-4;
  background: linear-gradient(to top, var(--p-drawer-background) 35%, transparent);
}

.scroll-hint-button {
  @apply pointer-events-auto inline-flex items-center gap-2 rounded-full px-4 py-2 shadow-lg
    bg-primary-500 text-white hover:bg-primary-600 transition-colors;
}

.scroll-top-button {
  @apply sticky bottom-20 ml-auto -mt-11 flex h-11 w-11 items-center justify-center rounded-full shadow-lg
    bg-white text-primary-500 ring-1 ring-primary-500/30 hover:bg-primary-500 hover:text-white transition-colors
    dark:bg-neutral-800;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
