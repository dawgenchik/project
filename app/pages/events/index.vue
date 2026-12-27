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
  </div>
</template>


<script setup>
  const list = ref([]);
  const url = useBaseUrl();

  const { data } = await useAsyncData("events", () => {
    return $fetch(url("/json/events.json"));
  });
  if (data?.value) list.value = data.value;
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