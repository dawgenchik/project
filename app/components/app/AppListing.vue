<template>
  <section class="app-listing">
    <h1 class="app-listing__title section-title">{{ title }}</h1>

    <div class="app-listing__list">
      <slot />
    </div>

    <button type="button" class="more-btn app-listing__more-btn"> Показать всё
      <SvgIcon
        class="more-btn__arrow"
        name="arrow_down"
        width="62"
        height="92"
      />
    </button>
  </section>
</template>

<script setup>
  const props = defineProps({
    title: {
      type: String,
      default: "",
    },
  });
</script>

<style lang="less">
  .app-listing {
    &__list {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 60px;
      @media @bw1340 {
        gap: 30px;
      }
      @media @bw1020 {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      @media @bw768 {
        grid-template-columns: 1fr;
      }
    }
  }
</style>