<template>
    <section class="events-upcoming">
        <div class="events-upcoming__wrapper">
        <div class="events-upcoming__container">
            <h2 class="events-upcoming__title section-title">Мероприятия</h2>

            <TheSwiper
            :component="EventCard"
            :list="list"
            class="events-upcoming__swiper"
            />

            <NuxtLink to="/events" class="events-upcoming__link link">
            Смотреть все
            </NuxtLink>
        </div>
        </div>
    </section>
</template>

<script setup>
    import { EventCard } from "#components";

    const url = useBaseUrl();

    const { data, refresh } = await useAsyncData(
        "events-upcoming",
        () => $fetch(url("/json/events.json")),
        { default: () => [] },
    );

    const list = computed(() => data.value || []);

    onMounted(() => {
        if (!list.value.length) refresh();
    });
</script>

<style lang="less">
    .events-upcoming {
        padding: 0 0 100px;

        &__wrapper {
        box-sizing: border-box;
        width: 100%;
        max-width: 1400px;
        margin: 0 auto;
        padding: 0 30px;
        }

        &__swiper {
        margin-bottom: 40px;
        }

        &__link {
        display: block;
        width: fit-content;
        margin: 0 0 0 auto;
        color: @black;
        font-family: @font1;
        font-size: 14px;
        text-decoration: none;
        transition: color 0.2s;
        &:hover {
            color: @red_dark;
        }
        }
    }
</style>