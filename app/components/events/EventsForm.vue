<template>
    <form class="events-form" novalidate @submit="onSubmit">
        <div class="events-form__list">
            <div class="events-form__group events-form__group--w50">
                <FieldRadio name="format" :options="[
                    { label: 'Мастер-класс/семинар', value: 'seminar' },
                    { label: 'Концерт/выступление', value: 'concert' },
                    { label: 'Выставка/показ', value: 'show' },
                    { label: 'Другое', value: 'other' },
                ]" 
                :initialValue="'seminar'" 
                :rules="{ required: true }" 
                :submitCount="submitCount"
                label="Формат мероприятия:" 
                class="events-form__field" 
                />
            </div>
            <div class="events-form__group events-form__group--w50">
                <FieldSelect name="amount" :options="[
                    {
                        label: 'до 20 человек',
                        value: '20',
                    },
                    {
                        label: 'от 20 до 100 человек',
                        value: '100',
                    },
                    {
                        label: 'от 100 до 500 человек',
                        value: '500',
                    },
                    {
                        label: 'более 500 человек',
                        value: '1000',
                    },
                ]"
                :initialValue="'20'"
                :rules="{ required: true }"
                :submitCount="submitCount"
                label="Планируемое количество посетителей:"
                placeholder="Выберите количество"
                class="events-form__field"
                />

                <FieldDate
                name="date"
                label="Дата проведения:"
                :rules="{ required: true }"
                :submitCount="submitCount"
                />
            </div>
            <div class="events-form__section">
                <h3 class="events-form__section-title field-title">
                    Контактные данные:
                </h3>

                <div class="events-form__list">
                    <FieldInput
                    name="first_name"
                    label="Имя"
                    placeholder="Имя"
                    :rules="{ required: true }"
                    :submitCount="submitCount"
                    class="events-form__field events-form__field--w50"
                    />

                    <FieldInput
                    name="last_name"
                    label="Фамилия"
                    placeholder="Фамилия"
                    :rules="{ required: true }"
                    :submitCount="submitCount"
                    class="events-form__field events-form__field--w50"
                    />

                    <FieldInput
                    name="phone"
                    label="Телефон"
                    placeholder="+7 (###) ###-##-##"
                    :rules="{ required: true, phone: true }"
                    mask="+7 (###) ###-##-##"
                    :submitCount="submitCount"
                    class="events-form__field events-form__field--w50"
                    />

                    <FieldInput
                    name="email"
                    label="Email"
                    type="email"
                    placeholder="Email"
                    :rules="{ required: true, email: true }"
                    :submitCount="submitCount"
                    class="events-form__field events-form__field--w50"
                    />

                    <FieldText
                    name="comment"
                    label="Комментарий"
                    placeholder="Комментарий"
                    :rules="{ required: false }"
                    :submitCount="submitCount"
                    class="events-form__field events-form__field--w100"
                    />

                    <FieldCheck
                    name="agreement"
                    :rules="{ required: true }"
                    :submitCount="submitCount"
                    :label="`Я соглашаюсь с <a href='#' target='_blank'>пользовательским соглашением</a> и с <a href='#' target='_blank'>политикой</a> использования персональных данных`"
                    smallLabel
                    class="events-form__field"
                    />
                </div>
            </div>
        </div>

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
    &__list {
        display: flex;
        flex-wrap: wrap;
        gap: 30px 60px;
        width: 100%;
        margin-bottom: 30px;

        @media @bw1340 {
            gap: 30px;
        }

        @media @bw768 {
            flex-direction: column;
        }
    }

    &__group {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 30px;

        @media @bw1340 {
            gap: 20px;
        }

        @media @bw768 {
            gap: 20px;
        }

        &--w50 {
            width: calc(50% - 30px);

            @media @bw1340 {
                width: calc(50% - 15px);
            }

            @media @bw768 {
                width: 100%;
            }
        }
    }

    &__field {
        &--w50 {
            width: calc(50% - 30px);

            @media @bw1340 {
                width: calc(50% - 15px);
            }

            @media @bw768 {
                width: 100%;
            }
        }

        &--w100 {
            width: 100%;
        }
    }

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
        width: 50%;
        color: @black;
        font-family: @font1;
        font-size: 16px;
        font-style: normal;
        font-weight: 600;
        line-height: 1.362;
        background-color: transparent;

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
        cursor: pointer;

        &:hover {
            color: @red_dark;
        }
    }
}
</style>