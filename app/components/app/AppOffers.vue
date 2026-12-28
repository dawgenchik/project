<template>
    <section class="app-offers">
        <h4 class="app-offers__title">Я хочу:</h4>
        <div class="app-offers__btns">
        <button
            type="button"
            class="app-offers__btn btn btn--red"
            @click="openPopup()">
            Провести мероприятие
        </button>

        <button type="button" class="app-offers__btn btn">
            Стать арендатором
        </button>
        </div>

        <ModalWindow
        :name="'getOffer'"
        :title="' Заполните форму<br />и мы подберем площадку'">
    <EventsForm @close="closePopup" />
    </ModalWindow>
</section>
</template>


<script setup>
    const store = useStore();

    const openPopup = () => {
        store.openModal("getOffer");
    };
    const closePopup = () => {
    store.closeModal("getOffer");
};
</script>

<style lang="less">
    .app-offers {
        box-sizing: border-box;
        width: 100%;
        max-width: 1400px;
        margin: 0 auto 100px;
        padding: 0 30px;
        text-align: center;

        &__title {
        margin: 0 0 30px;
        font-family: @font2;
        font-size: 36px;
        font-weight: 500;
        @media @bw768 {
            font-size: 24px;
        }
        }

        &__btns {
        display: flex;
        justify-content: center;
        gap: 30px;
        @media @bw768 {
            flex-direction: column;
            align-items: center;
        }
        }
    }
</style>