<template>
  <div class="events">
    <AppListing title="Мероприятия" class="events__listing">
      <EventCard
        v-for="(card, index) in list"
        :key="index"
        :data="card"
        class="app-listing__card"
      />
    </AppListing>

    <AppOffers />
  </div>
</template>

<script setup>
  const url = useBaseUrl();

  const { data, refresh } = await useAsyncData(
    "events",
    () => $fetch(url("/json/events.json")),
    { default: () => [] },
  );

  const list = computed(() => data.value || []);

  onMounted(() => {
    if (!list.value.length) refresh();
  });
</script>

<style lang="less">
  .events {
      box-sizing: border-box;
      width: 100%;
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 30px 150px;
  }

</style>