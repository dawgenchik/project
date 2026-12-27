<template>
    <ClientOnly>
        <teleport to="body">
        <div v-if="isActive" class="modal-window">
            <div class="modal-window__wrapper">
            <div class="modal-window__sticky-close">
                <button
                type="button"
                title="Закрыть"
                class="modal-window__x-btn x-btn"
                @click="close"
                >
                <SvgIcon class="x-btn__icon" name="x" width="12" height="12" />
                </button>
            </div>

            <div class="modal-window__container">
                <h2 class="modal-window__title" v-html="title"></h2>

                <slot></slot>
            </div>
            </div>
        </div>
        </teleport>
    </ClientOnly>
</template>

<script setup>
    const props = defineProps({
        name: {
        type: String,
        required: true,
        },
        title: {
        type: String,
        default: "",
        },
    });

    const store = useStore();

    const isActive = computed(() => {
        return props.name ? store.modal[props.name] : null;
    });

    const close = () => {
        if (props.name) store.closeModal(props.name);
    };
</script>

<style lang="less">
        .modal-window {
            box-sizing: border-box;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            display: flex;
            padding: 90px 95px 50px;
            background-color: rgba(28, 27, 27, 0.4);
            backdrop-filter: blur(50px);
            overflow-y: auto;
            z-index: 110;
            @media @bw1340 {
            padding: 70px 40px 50px;
            }
            @media @bw768 {
            padding: 80px 20px 50px;
            }

        &__wrapper {
            box-sizing: border-box;
            position: relative;
            display: flex;
            flex-direction: column;
            width: 100%;
            max-width: 1210px;
            margin: auto;
            background-color: @gray;
            }

        &__container {
            box-sizing: border-box;
            width: 100%;
            max-width: 950px;
            margin: 0 auto;
            padding: 0 40px 40px;
            @media @bw768 {
                padding: 0 20px 40px;
            }
            }

        &__sticky-close {
            position: sticky;
            top: 0;
            align-self: flex-end;
            width: 0;
            height: 0;
        }

        &__x-btn {
            position: absolute;
            top: -30px;
            right: -30px;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 60px;
            height: 60px;
            border: none;
            border-radius: 50%;
            background-color: @black;
            color: @white;
            cursor: pointer;
            transition: background-color 0.2s;
            @media @bw768 {
                width: 36px;
                height: 36px;
                top: -18px;
                right: -18px;
            }
        &:hover {
            background-color: @red_dark;
        }
        }

        &__title {
            box-sizing: border-box;
            display: flex;
            align-items: center;
            margin: -40px 0 70px -27px;
            padding: 10px 85px;
            max-width: 595px;
            width: 100%;
            min-height: 80px;
            background-color: @black;
            color: @white;
            text-transform: uppercase;
            font-family: @font2;
            font-size: 22px;
            font-weight: 400;
            line-height: 1.36;
            letter-spacing: 0.02em;
            z-index: 1;
            @media @bw1340 {
                padding: 10px 20px;
            }
            @media @bw768 {
                font-size: 14px;
                margin: -30px 30px 40px 0;
            }
            }
    }

    .x-btn__icon {
            display: block;
            width: 24px;
            height: 24px;
            pointer-events: none;
            @media @bw768 {
            width: 21.6px;
            height: 21.6px;
            }
    }
</style>