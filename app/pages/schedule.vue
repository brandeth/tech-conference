<template>
  <main id="top" class="schedule-page">
    <SiteNav />

    <section
      class="schedule-page__inner mx-auto w-[calc(100%_-_40px)] max-w-[1440px] max-[560px]:w-[calc(100%_-_32px)]"
      aria-labelledby="schedule-title"
    >
      <header class="schedule-page__header">
        <h1 id="schedule-title" class="schedule-page__title text-preset-2">
          // schedule
        </h1>
      </header>

      <ScheduleFilter
        v-model:selected-day="selectedDay"
        v-model:selected-filters="selectedFilters"
        v-model:my-schedule-only="myScheduleOnly"
      />

      <div class="schedule-page__divider" aria-hidden="true" />

      <div class="schedule-page__list" aria-live="polite">
        <HighlightCard
          v-for="(session, index) in filteredSessions"
          :key="session.id"
          :track-name="session.trackName"
          :title="session.title"
          :speaker-name="session.speakerName"
          :speaker-company="session.speakerCompany"
          :start-time="session.startTime"
          :end-time="session.endTime"
          :day="session.day"
          :bg-color="session.bgColor"
          :details="session.details"
          :initially-open="index === 0"
          :saved="isSaved(session.id)"
          @update:saved="setSaved(session.id, $event)"
        />

        <p
          v-if="filteredSessions.length === 0"
          class="schedule-page__empty text-preset-6-medium"
        >
          {{ emptyMessage }}
        </p>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { isDayId, isFilterableTrackId, sessions } from '~/data/schedule'

useSeoMeta({
  title: 'Schedule | DEVHORIZON',
})

const selectedDay = ref<string>('day-01')
const selectedFilters = ref<string[]>([])
const myScheduleOnly = ref(false)

const route = useRoute()
const { isSaved, setSaved } = useSavedTalks()

const scheduleCards = sessions.map((session) => ({
  ...toSessionCard(session),
  dayId: session.day,
  trackId: session.track as string,
}))

watch(
  () => route.query,
  (query) => {
    selectedDay.value = isDayId(query.day) ? query.day : 'day-01'
    selectedFilters.value = isFilterableTrackId(query.track) ? [query.track] : []
    myScheduleOnly.value = false
  },
  { immediate: true },
)

const filteredSessions = computed(() =>
  scheduleCards.filter((session) => {
    const matchesDay = session.dayId === selectedDay.value
    const matchesTrack =
      selectedFilters.value.length === 0 ||
      selectedFilters.value.includes(session.trackId)
    const matchesSaved = !myScheduleOnly.value || isSaved(session.id)

    return matchesDay && matchesTrack && matchesSaved
  }),
)

const emptyMessage = computed(() =>
  myScheduleOnly.value
    ? 'No saved talks for this day yet. Use the star on a session to add it to your schedule.'
    : 'No sessions match these filters.',
)
</script>

<style scoped>
.schedule-page {
  min-height: 100vh;
  overflow: hidden;
  background: var(--color-brand-neutral-900);
  color: var(--color-brand-neutral-100);
}

.schedule-page__inner {
  display: grid;
  gap: 20px;
  padding: 44px 0 96px;
}

.schedule-page__header {
  display: grid;
  gap: 12px;
}

.schedule-page__title {
  color: var(--color-brand-green-200);
}

.schedule-page :deep(.schedule-filter) {
  border-bottom: 0;
  padding-bottom: 0;
}

.schedule-page__divider {
  height: 1px;
  background: var(--color-brand-neutral-600);
}

.schedule-page__list {
  display: grid;
  gap: 16px;
}

.schedule-page :deep(.highlight-card__content) {
  padding: 24px;
}

.schedule-page__empty {
  border: 1px solid var(--color-brand-neutral-600);
  padding: 24px;
  color: var(--color-brand-neutral-200);
  text-transform: uppercase;
}

@media (max-width: 640px) {
  .schedule-page__inner {
    gap: 18px;
    padding: 36px 0 64px;
  }
}
</style>
