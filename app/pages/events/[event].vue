<template>
  <article v-if="data" class="event">
    <header class="event__header">
      <h1 class="event__title title">{{ data.title }}</h1>

      <div class="event__about">
        <div class="event__info">
          <time v-if="datetime" :datetime="data.date" class="event__time">
            {{ datetime.date }}
          </time>
          <div class="event__info-text">{{ data.location }}</div>
        </div>

        <picture class="event__picture">
        <source type="image/webp" :srcset="url(data.img_webp)" />
        <img :src="url(data.img)" :alt="data.alt" class="event__image" />
        </picture>

        <div class="event__info">
          <span v-if="datetime" class="event__time" data-caption="начало">
            {{ datetime.time }}
          </span>
          <div class="event__info-text">{{ data.address }}</div>
        </div>
      </div>
    </header>

    <div class="event__container">
      <div class="content event__content" v-html="data.content"></div>
          <EventReserve />
    </div>
  </article>
</template>

<script setup>
  const url = useBaseUrl();
  const slug = computed(() => useRoute().params.event);
  const URL = computed(() => url(`/json/events/${slug.value}.json`));

  const { data, refresh } = await useFetch(URL);

  onMounted(() => {
    if (!data.value) refresh();
  });

  const datetime = computed(() => {
    try {
      const date = new Date(data.value.date);
      return {
        date: date.toLocaleDateString(),
        time: date.toLocaleTimeString("ru-RU", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
    } catch {
      return null;
    }
  });
</script>


<style lang="less">
  .event {
    position: relative;
    @media @bw768 {
      margin-top: 80px;
    }
    &__title {
      color: @black;
      text-align: center;
      font-family: @font2;
      font-size: 70px;
      font-style: normal;
      font-weight: 500;
      line-height: 1.28;
      padding-bottom: 40px;
      @media @bw1020 {
        font-size: 40px;
      }
      @media @bw768 {
        font-size: 20px;
      }
    }
    &__about {
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 60px;
      @media @bw1660 {
        gap: 50px;
      }
      @media @bw1020 {
        gap: 30px;
      }
      @media @bw768 {
        gap: 10px;
        margin-top: 302px;
      }
    }
    &__info {
      display: flex;
      flex-direction: column;
      width: 200px;
      gap: 12px;
      &:first-child {
        text-align: right;
        &::after {
          content: "";
          width: 139px;
          height: 1px;
          margin: 0 0 0 auto;
          background: linear-gradient(270deg, #1c1b1b 0%, rgba(255, 255, 255, 0) 82.86%);
        }
      }
      &:last-child::after {
        content: "";
        width: 139px;
        height: 1px;
        background: linear-gradient(90deg, #1c1b1b 0%, rgba(255, 255, 255, 0) 82.86%);
      }
    }
    &__time {
      color: @black;
      font-family: @font3;
      font-size: 30px;
      font-weight: 300;
      line-height: 1.2;
      text-transform: uppercase;
      @media @bw1020 {
        font-size: 18px;
      }
      &[data-caption]::before {
        content: attr(data-caption);
        display: block;
        margin-bottom: 4px;
        font-size: 12px;
        font-weight: 700;
      }
    }
    &__info-text {
      color: @black;
      font-family: @font3;
      font-size: 16px;
      font-weight: 700;
      line-height: 1.2;
      text-transform: uppercase;
      @media @bw1020 {
        font-size: 12px;
      }
    }
    &__picture {
      display: block;
      flex: none;
      width: 497px;
      height: 532px;
      @media @bw1660 {
        width: 426px;
        height: 456px;
      }
      @media @bw1020 {
        width: 245px;
        height: 262px;
      }
      @media @bw768 {
        position: absolute;
        top: 65px;
        left: 0;
        right: 0;
        margin: 0 auto;
      }
    }
    &__image {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    &__container {
      box-sizing: border-box;
      width: 100%;
      max-width: 1400px;
      margin: 40px auto;
      padding: 0 30px;
    }
    &__content {
      max-width: 868px;
      margin-bottom: 50px;
      font-size: 16px;
      font-weight: 400;
    }
  }

  .content {
    h5 {
      margin: 0 0 15px;
      font-size: 20px;
      font-weight: 700;
    }
    ul,
    ol {
      margin: 0;
      padding-left: 25px;
    }
    li {
      margin-bottom: 8px;
    }
  }
</style>
