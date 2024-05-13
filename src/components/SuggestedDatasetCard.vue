<template>
  <div class="suggested-dataset-card">
    <slot name="category">
      <div class="suggested-dataset-card__category d-flex flex-row align-items-center by-copy-small-regular text-by-neutral-60">
        <PhStar class="suggested-dataset-card__category__img text-by-neutral-60" />
        <span class="ml-2">Empfehlung</span>
      </div>
    </slot>
    <slot name="body">
      <div class="suggested-dataset-card__body-footer">
        <div class="suggested-dataset-card__body">
          <div>
            <h4 class="by-heading-4 text-by-blue-100">Geologische Karte von Ingolstadt</h4>
            <p class="by-copy-small-semibold text-by-neutral-60">Stadt Ingolstadt</p>
          </div>
          <p class="by-copy-small-regular text-by-neutral-60 suggested-dataset-card__body__description">Die vorliegenden Daten enthalten eine überjährige monatliche Übersicht der Entwicklung der Kuhmilchpreisarten: - Ab Hof mit standardisiertem Fett- und Eiweißgehalt von 4,0 % Fett und 3,4 % Eiweiß - Ab Hof mit tatsächlichem Fett- und Eiweißgehalt - Frei Molkerei mit standardisiertem Fett- und Eiweißgehalt von 4,0 % Fett und 3,4 % Eiweiß in Deutschland und den Bundesländern.est</p>
          <div class="suggested-dataset-card__body__chips">
            <div class="by-chip by-chip-static">WMS</div>
            <div class="by-chip by-chip-static">WMS</div>
            <div class="by-chip by-chip-static">WMS</div>
            <div class="by-chip by-chip-static">WMS</div>
          </div>
        </div>
        <div class="suggested-dataset-card__footer">
          <a class="by-link-light">
            Zum Datensatz
            <PhCaretRight />
          </a>
        </div>
      </div>
    </slot>
  </div>
</template>

<script setup lang="ts">
import PhCaretRight from '~icons/ph/caret-right';
import PhStar from '~icons/ph/star';
</script>

<style scoped lang="scss">
.suggested-dataset-card {
  display: flex;
  min-width: 260px;
  padding: 32px;
  flex-direction: column;
  align-items: flex-start;
  gap: 64px;
  flex: 1 0 0;

  border-radius: var(--Border-Radius, 8px);
  border-bottom: 1px solid var(--Neutral-10, #F1F1F3);
  background: var(--Neutral-0, #FFF);

  &__category {
    &__img {
      width: var(--Spacer-Custom-1, 32px);
      height: var(--Spacer-Custom-1, 32px);
    }
  }

  &__body {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--Spacer-Custom-1, 32px);
    align-self: stretch;

    &__description {
      display: -webkit-box;
      max-width: 100%;
      -webkit-line-clamp: 5;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    &__chips {
      display: flex;
      align-items: flex-start;
      align-content: flex-start;
      gap: 8px;
      align-self: stretch;
      flex-wrap: wrap;
    }
  }

  &__footer {
    a {
      display: flex;
      padding: 4px 16px;
      align-items: center;
      gap: 8px;
    }
  }

  &__body-footer {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: var(--Spacer-Custom-1, 32px);
    align-self: stretch;
  }
}
</style>
