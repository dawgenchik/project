<template>
    <form class="events-form" @submit="onSubmit">
        <div class="events-form__btns">
        <button type="submit" class="btn events-form__submit">Отправить</button>

        <button type="button" class="events-form__close-btn" @click="close">
            Закрыть
        </button>
        </div>
    </form>
    </template>

    <script setup>
    import { useForm } from "vee-validate";

    const emits = defineEmits(["close"]);

    const { submitCount, handleSubmit } = useForm();

    const close = () => {
        emits("close");
    };

    const onSubmit = handleSubmit((submitValues) => {
        console.log(submitValues);
        alert("Отправлено");

        close();
    });
    </script>

    <style lang="less">
    .events-form {
        &__btns {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 60px;
            margin-top: 40px;

            @media @bw1340 {
                gap: 30px;
            }

            @media @bw768 {
                flex-direction: column;
            }
        }

        &__submit,
        &__close-btn {
            color: @black;
            font-family: @font1;
            font-size: 16px;
            font-style: normal;
            font-weight: 600;
            line-height: 1.362;
            background-color: transparent;
            width: 50%;

            @media @bw768 {
                width: 100%;
                font-size: 14px;
            }
        }

        &__submit {
            border: 1px solid @black;

            &:hover {
                background-color: @black;
                color: @white;
            }
        }

        &__close-btn {
            border: none;

            &:hover {
                cursor: pointer;
                color: @red_dark;
            }
        }
}
</style>