<template>
  <article
    class="highlight-card"
    :class="{
      'highlight-card--expanded': isExpanded,
      'highlight-card--compact': compact,
    }"
    :style="cardStyle"
  >
    <div class="highlight-card__track">
      <p class="highlight-card__track-name text-preset-7">{{ trackName }}</p>
    </div>

    <div class="highlight-card__content">
      <div class="highlight-card__summary">
        <h3 class="highlight-card__title text-preset-2">{{ title }}</h3>

        <p
          class="highlight-card__speaker text-preset-5"
          :aria-label="speakerLabel"
        >
          <span class="highlight-card__speaker-name text-preset-5-bold">{{
            speakerName
          }}</span>
          <span class="highlight-card__speaker-divider" aria-hidden="true"
            >//</span
          >
          <span>{{ speakerCompany }}</span>
        </p>
      </div>

      <button
        v-if="!compact"
        class="highlight-card__toggle text-preset-7"
        type="button"
        :aria-expanded="isExpanded"
        @click="isExpanded = !isExpanded"
      >
        <span aria-hidden="true">{{ isExpanded ? "-" : "+" }}</span>
        {{ isExpanded ? "Hide details" : "Show details" }}
      </button>

      <div v-if="!compact && isExpanded" class="highlight-card__details text-preset-6">
        <slot>{{ details }}</slot>
      </div>
    </div>

    <aside class="highlight-card__meta" aria-label="Session timing">
      <div class="highlight-card__time">
        <time class="highlight-card__start text-preset-4">{{ startTime }}</time>
        <time class="highlight-card__end text-preset-7">{{ endTime }}</time>
      </div>

      <span class="highlight-card__meta-spacer" aria-hidden="true" />

      <img
        class="highlight-card__barcode"
        :src="barcodeSrc"
        alt=""
        aria-hidden="true"
      />

      <span class="highlight-card__meta-spacer" aria-hidden="true" />

      <div class="highlight-card__footer">
        <p class="highlight-card__day text-preset-7">{{ day }}</p>

        <button
          class="highlight-card__bookmark"
          type="button"
          :aria-label="bookmarkLabel"
          :aria-pressed="isBookmarked"
          @click="isBookmarked = !isBookmarked"
        >
          <svg
            class="highlight-card__bookmark-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="m12 3.5 2.58 5.24 5.78.84-4.18 4.08.99 5.76L12 16.7l-5.17 2.72.99-5.76-4.18-4.08 5.78-.84L12 3.5Z"
            />
          </svg>
        </button>
      </div>
    </aside>
  </article>
</template>

<script setup lang="ts">
import barcodeSrc from "~/assets/images/barcode.svg";

const props = withDefaults(
  defineProps<{
    trackName: string;
    title: string;
    speakerName: string;
    speakerCompany: string;
    startTime: string;
    endTime: string;
    day: string;
    bgColor?: string;
    details?: string;
    initiallyOpen?: boolean;
    compact?: boolean;
  }>(),
  {
    bgColor: "var(--color-brand-yellow-100)",
    details: "",
    initiallyOpen: false,
    compact: false,
  },
);

const isExpanded = ref(props.initiallyOpen);

// Bind with v-model:saved to share bookmark state (see useSavedTalks).
// Left unbound, the card keeps its own local state, e.g. on /design-system.
const isBookmarked = defineModel<boolean>("saved", { default: false });

const cardStyle = computed(() => ({
  "--highlight-card-bg": props.bgColor,
  "--highlight-card-accent": props.bgColor,
}));

const speakerLabel = computed(
  () => `${props.speakerName}, ${props.speakerCompany}`,
);
const bookmarkLabel = computed(() => `Bookmark ${props.title} (${props.day})`);

</script>

<style scoped>
.highlight-card {
  display: grid;
  width: 100%;
  min-height: 150px;
  grid-template-columns: 40px minmax(0, 1fr) 156px;
  border: 1px solid var(--color-brand-neutral-600);
  background: var(--highlight-card-bg);
  color: var(--color-brand-neutral-900);
}

.highlight-card__track {
  display: grid;
  place-items: center;
  background: var(--color-brand-neutral-900);
}

.highlight-card__track-name {
  color: var(--highlight-card-accent);
  text-transform: uppercase;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
}

.highlight-card__content {
  display: grid;
  align-content: start;
  gap: 14px;
  padding: 16px;
}

.highlight-card__summary {
  display: grid;
  gap: 10px;
}

.highlight-card__title {
  max-width: 840px;
  color: var(--color-brand-neutral-900);
  /* Break a long word rather than overflow the card at large text sizes. */
  overflow-wrap: anywhere;
  hyphens: auto;
}

.highlight-card__speaker {
  display: flex;
  flex-wrap: wrap;
  gap: 0 14px;
  color: var(--color-brand-neutral-600);
}

.highlight-card__speaker-name {
  color: var(--color-brand-neutral-900);
}

.highlight-card__speaker-divider {
  color: var(--color-brand-neutral-900);
}

.highlight-card__toggle {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  gap: 8px;
  border: 0;
  background: transparent;
  color: var(--color-brand-neutral-600);
  cursor: pointer;
  padding: 0;
  text-transform: uppercase;
}

.highlight-card__toggle:focus-visible {
  outline: 1px dashed var(--color-brand-neutral-900);
  outline-offset: 4px;
}

.highlight-card__details {
  max-width: 760px;
  color: var(--color-brand-neutral-600);
  white-space: pre-line;
}

.highlight-card__meta {
  display: grid;
  grid-template-rows:
    minmax(0, 1fr) auto minmax(0, 0fr) auto minmax(0, 0fr) auto minmax(
      0,
      1fr
    );
  align-content: stretch;
  justify-items: center;
  border-left: 2px dashed var(--color-brand-neutral-900);
  padding: 16px;
  text-align: center;
}

.highlight-card--expanded .highlight-card__meta {
  grid-template-rows:
    minmax(0, 0fr) auto minmax(0, 1fr) auto minmax(0, 1fr) auto minmax(
      0,
      0fr
    );
}

.highlight-card__meta::before,
.highlight-card__meta::after {
  content: "";
  min-height: 0;
}

.highlight-card__meta::before {
  grid-row: 1;
}

.highlight-card__meta::after {
  grid-row: 7;
}

.highlight-card__time {
  display: grid;
  grid-row: 2;
  gap: 0;
}

.highlight-card__start,
.highlight-card__end {
  color: var(--color-brand-neutral-900);
}

.highlight-card__barcode {
  grid-row: 4;
  width: 122px;
  height: 40px;
  margin-block: 8px;
  object-fit: contain;
}

/* Day label and bookmark share the last row: side by side on desktop, and
   wrapping onto two lines if larger text needs the room. */
.highlight-card__footer {
  display: flex;
  grid-row: 6;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px 12px;
}

.highlight-card__day {
  color: var(--color-brand-neutral-900);
  text-transform: uppercase;
}

.highlight-card__bookmark {
  display: inline-grid;
  flex: none;
  width: 38px;
  height: 38px;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: var(--color-brand-neutral-900);
  color: var(--color-brand-neutral-100);
  cursor: pointer;
  padding: 0;
}

.highlight-card__bookmark:focus-visible {
  outline: 1px dashed var(--color-brand-neutral-900);
  outline-offset: 4px;
}

.highlight-card__bookmark-icon {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.highlight-card__bookmark[aria-pressed="true"] .highlight-card__bookmark-icon {
  fill: currentColor;
}

.highlight-card--compact {
  min-height: 132px;
  grid-template-columns: 40px minmax(0, 1fr) 130px;
}

.highlight-card--compact .highlight-card__content {
  align-content: center;
  padding: 20px;
}

.highlight-card--compact .highlight-card__meta {
  grid-template-rows: auto auto auto;
  align-content: center;
  gap: 10px;
  padding: 12px;
}

.highlight-card--compact .highlight-card__time,
.highlight-card--compact .highlight-card__barcode,
.highlight-card--compact .highlight-card__footer {
  grid-row: auto;
}

.highlight-card--compact .highlight-card__barcode {
  width: 100px;
  height: 34px;
  margin: 0;
}

.highlight-card--compact .highlight-card__day,
.highlight-card--compact .highlight-card__meta-spacer,
.highlight-card--compact .highlight-card__meta::before,
.highlight-card--compact .highlight-card__meta::after {
  display: none;
}

.highlight-card--compact .highlight-card__bookmark {
  width: 32px;
  height: 32px;
}

@media (min-width: 761px) and (max-width: 1024px) {
  .highlight-card {
    grid-template-columns: 40px minmax(0, 1fr) 168px;
    min-height: 188px;
  }

  .highlight-card__content {
    padding: 16px;
  }

  .highlight-card__title {
    font-size: 1.75rem;
    line-height: 110%;
  }

  .highlight-card__barcode {
    width: 116px;
    height: 38px;
    margin-block: 9px;
  }

  .highlight-card__day {
    display: none;
  }
}

@media (max-width: 760px) {
  .highlight-card {
    grid-template-columns: minmax(0, 1fr);
    min-height: 0;
  }

  .highlight-card__track {
    min-height: 47px;
    padding: 10px 18px;
  }

  .highlight-card__track-name {
    writing-mode: horizontal-tb;
    transform: none;
    text-align: center;
  }

  .highlight-card__content {
    gap: 20px;
    padding: 16px;
  }

  .highlight-card__summary {
    gap: 17px;
  }

  .highlight-card__title {
    font-size: 2rem;
    line-height: 110%;
  }

  .highlight-card__speaker {
    gap: 0 15px;
  }

  .highlight-card__toggle {
    order: 3;
  }

  .highlight-card__details {
    order: 2;
    max-width: none;
    border-top: 1px solid
      color-mix(in srgb, var(--color-brand-neutral-900) 12%, transparent);
    padding-top: 24px;
  }

  .highlight-card__meta {
    grid-column: 1 / -1;
    grid-template-columns: 84px minmax(0, 1fr) 52px;
    grid-template-rows: none;
    min-height: 108px;
    align-items: center;
    align-content: center;
    border-top: 2px dashed var(--color-brand-neutral-900);
    border-left: 0;
    column-gap: 16px;
    padding: 20px 24px 18px;
    text-align: left;
  }

  .highlight-card--expanded .highlight-card__meta {
    grid-template-rows: none;
  }

  .highlight-card__time {
    grid-row: auto;
    gap: 4px;
    justify-self: start;
  }

  .highlight-card__barcode {
    grid-row: auto;
    justify-self: center;
    width: 184px;
    max-width: 100%;
    height: 62px;
    margin-block: 0;
  }

  .highlight-card__footer {
    grid-row: auto;
    justify-self: end;
  }

  .highlight-card__day {
    display: none;
  }

  .highlight-card__bookmark {
    width: 52px;
    height: 52px;
  }

  .highlight-card__bookmark-icon {
    width: 28px;
    height: 28px;
  }

  .highlight-card__meta-spacer {
    display: none;
  }

  .highlight-card__meta::before,
  .highlight-card__meta::after {
    display: none;
  }

  .highlight-card--compact {
    grid-template-columns: minmax(0, 1fr);
  }

  .highlight-card--compact .highlight-card__content {
    padding: 16px;
  }

  .highlight-card--compact .highlight-card__meta {
    grid-template-columns: 84px minmax(0, 1fr) 38px;
    min-height: 92px;
    padding: 16px;
  }

  .highlight-card--compact .highlight-card__bookmark {
    width: 38px;
    height: 38px;
  }
}
</style>
