<template>
  <section
    id="schedule-highlights"
    class="schedule-highlights mx-auto w-[calc(100%_-_40px)] max-w-[1440px] max-[560px]:w-[calc(100%_-_30px)]"
    aria-labelledby="schedule-highlights-title"
  >
    <p class="schedule-highlights__eyebrow text-preset-6-extrabold" aria-hidden="true">// SCHEDULE_HIGHLIGHTS</p>
    <h2 id="schedule-highlights-title" class="sr-only">Schedule Highlights</h2>

    <div class="schedule-highlights__list">
      <HighlightCard
        v-for="session in scheduleHighlights"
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
        :saved="isSaved(session.id)"
        @update:saved="setSaved(session.id, $event)"
      />
    </div>

    <NuxtLink class="schedule-highlights__cta" to="/schedule">
      View full schedule
    </NuxtLink>
  </section>
</template>

<script setup lang="ts">
import { sessions } from '~/data/schedule'

const { isSaved, setSaved } = useSavedTalks()

const scheduleHighlights = sessions
  .filter((session) => session.highlight)
  .map(toSessionCard)
</script>

<style scoped>
.schedule-highlights {
  display: grid;
  gap: 24px;
  padding: 0 0 96px;
}

.schedule-highlights__eyebrow {
  color: var(--color-brand-green-200);
}

.schedule-highlights__list {
  display: grid;
  gap: 16px;
}

.schedule-highlights__cta {
  display: inline-flex;
  min-height: 54px;
  align-items: center;
  justify-content: center;
  justify-self: center;
  margin-top: 24px;
  padding: 8px 24px;
  border: 1px solid var(--color-brand-neutral-100);
  background: var(--color-brand-neutral-900);
  box-shadow: 2px 2px 0 var(--color-brand-neutral-100);
  color: var(--color-brand-neutral-100);
  font-family: var(--font-jetbrains-mono);
  font-size: 1rem;
  font-weight: 700;
  line-height: 140%;
  text-decoration: none;
  text-transform: uppercase;
  transition:
    background-color 150ms ease-out,
    border-color 150ms ease-out,
    box-shadow 150ms ease-out,
    color 150ms ease-out,
    transform 150ms ease-out;
}

.schedule-highlights__cta:hover {
  border-color: var(--color-brand-green-200);
  background: var(--color-brand-green-200);
  box-shadow: 4px 4px 0 var(--color-brand-neutral-600);
  color: var(--color-brand-neutral-900);
}

.schedule-highlights__cta:focus-visible {
  border-color: transparent;
  background:
    var(--focus-ring),
    var(--color-brand-neutral-900);
  box-shadow: 2px 2px 0 var(--color-brand-green-200);
  color: var(--color-brand-neutral-100);
  outline: none;
}

.schedule-highlights__cta:active {
  box-shadow: 1px 1px 0 var(--color-brand-neutral-600);
  transform: translate(2px, 2px);
}

@media (max-width: 640px) {
  .schedule-highlights {
    padding-bottom: 64px;
  }
}
</style>
