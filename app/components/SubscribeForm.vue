<template>
    <form class="subscribe-form" novalidate @submit.prevent="onSubmit">
        <h4 class="subscribe-form__title">
        Подпишись и будь в курсе происходящего
        </h4>

        <div class="subscribe-form__wrapper">
        <div class="subscribe-form__field-wrapper">
            <input
            v-model="email"
            type="email"
            placeholder="Email"
            class="subscribe-form__input"
            required
            />

            <span
            v-if="submitCount && (!email || !emailIsValid)"
            class="subscribe-form__error field-error"
            >
            {{
                email && !emailIsValid
                ? "Email указан неверно"
                : "Это поле обязательно"
            }}
            </span>
        </div>

        <button type="submit" class="subscribe-form__submit">Подписаться</button>
        </div>

        <label class="subscribe-form__check check">
        <input
            v-model="agreement"
            :true-value="1"
            :false-value="0"
            type="checkbox"
            class="check__input"
            required
        />
        <span class="check__mark"></span>
        <span class="check__caption check__caption--s">
            Согласен на обработку персональных данных
        </span>
        </label>

        <span
        v-if="submitCount && !agreement"
        class="subscribe-form__error field-error"
        >
        Это поле обязательно
        </span>
    </form>
</template>

<script setup>
        const email = ref("");
        const agreement = ref(0);
        const submitCount = ref(0);

        const emailIsValid = computed(() => {
            return /^[-\w.]+@([A-Za-z0-9][-A-Za-z0-9]+\.)+[A-Za-z]{2,6}$/.test(
            email.value,
            );
        });

        const onSubmit = () => {
            submitCount.value += 1;
            if (!email.value || !emailIsValid.value || !agreement.value) return;

            console.log({ email: email.value, agreement: agreement.value });
            alert("Подписка оформлена");

            email.value = "";
            agreement.value = 0;
            submitCount.value = 0;
        };
</script>

<style lang="less">
    .subscribe-form {
    display: flex;
    flex-direction: column;

    &__title {
        margin: 0 0 24px;
        font-size: 16px;
        font-weight: 600;
        line-height: normal;
    @media @bw768 {
        font-size: 13px;
        font-weight: 400;
        margin-bottom: 14px;
        text-align: center;
    }
    }

    &__wrapper {
        position: relative;
        display: flex;
        flex-direction: column;
        width: 410px;
        margin-bottom: 15px;
    @media @bw1020 {
        width: 375px;
        }
    @media @bw650 {
        top: 0;
        left: -20px;
        width: 100vw;
        }
    }

    &__field-wrapper {
        width: 100%;
    }

    &__input {
        box-sizing: border-box;
        width: 100%;
        height: 46px;
        padding: 15px 28px;
        border: none;
    @media @bw1660 {
        width: 233px;
    }
    @media @bw650 {
        padding: 15px 20px;
        width: 100%;
    }
    &:focus {
        outline: none;
    }
    }

    &__submit {
        position: absolute;
        top: 0;
        right: 0;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        height: 46px;
        padding: 15px 23px;
        border: none;
        background-color: @black;
        color: @white;
        font-family: @font1;
        font-size: 14px;
        font-weight: 400;
        cursor: pointer;
        transition: background-color 0.2s;
    @media @bw650 {
        padding: 15px 20px;
    }
    &:hover {
        background-color: @red_dark;
        }
    }

    &__check.check {
        gap: 15px;
        align-items: center;

    .check__caption {
        font-size: 14px;
        font-weight: 300;
        @media @bw650 {
        font-size: 12px;
        }
        }
    }
    }
</style>