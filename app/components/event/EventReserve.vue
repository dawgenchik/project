<template>
    <section class="event__reserve">
        <form class="reserve" novalidate @submit="onSubmit">
            <div class="reserve__checks">
                <h4 class="reserve__section-title">Забронировать столик</h4>

                <FieldCheckbox v-for="table in tables" :key="table.id" name="tables" :value="table.id"
                    :label="`${table.id} стол`" :color="table.type" :disabled="table.booked" class="reserve__check" />

                <span v-if="submitCount && !selected.length" class="field-error">
                    Выберите хотя бы один стол
                </span>
            </div>

            <div class="reserve__scheme">
                <h4 class="reserve__scheme-title">Сцена</h4>
                <div class="reserve__scheme-wrapper">
                    <EventReserveScheme
                        class="reserve__scene"
                        :selected="selected"
                        :booked="bookedIds"
                        @toggle="toggleTable"
                    />
                    </div>
            </div>

            <div class="reserve__order">
                <h4 class="reserve__section-title">Ваши пригласительные билеты</h4>

                <div v-for="row in order" :key="row.price" class="reserve__tickets">
                    <span class="reserve__qty">{{ row.qty }} шт. | {{ row.price }}</span>
                    <span class="reserve__sum">{{ row.sum }} ₽</span>
                </div>

                <p v-if="!order.length" class="reserve__empty">Столы не выбраны</p>

                <div class="reserve__total">
                    <span>Сумма</span>
                    <span>{{ total }} ₽</span>
                </div>

                <button type="submit" class="btn btn--red reserve__submit">
                    Купить билеты
                </button>
            </div>

            <div class="reserve__legend legend">
                <h4 class="reserve__section-title">Стоимость пригласительного билета</h4>

                <div v-for="item in legend" :key="item.type" class="legend__cost">
                    <span class="legend__rect" :class="`rect-${item.type}`"></span>
                    <span class="legend__cost-el">{{ item.price }}₽ | 1 персона</span>
                </div>

                <h4 class="legend__title">Примечание</h4>

                <div class="legend__cost">
                    <span class="legend__circle circle-red"></span>
                    <span class="legend__cost-el">доступные места</span>
                </div>
                <div class="legend__cost">
                    <span class="legend__circle circle-gray"></span>
                    <span class="legend__cost-el">забронировано</span>
                </div>
            </div>
        </form>
    </section>
</template>

<script setup>
import { useForm } from "vee-validate";

const url = useBaseUrl();

const { data, refresh } = await useAsyncData(
    "tables",
    () => $fetch(url("/json/tables.json")),
    { default: () => [] },
);

const tables = computed(() => data.value || []);

onMounted(() => {
    if (!tables.value.length) refresh();
});

const { values, submitCount, handleSubmit, setFieldValue } = useForm({
    initialValues: { tables: [] },
});

const selected = computed(() => values.tables || []);
    const bookedIds = computed(() =>
        tables.value.filter((table) => table.booked).map((table) => table.id),
    );

    const toggleTable = (id) => {
    const current = [...selected.value];
    const index = current.indexOf(id);

    if (index === -1) current.push(id);
    else current.splice(index, 1);

    setFieldValue("tables", current);
    };

const order = computed(() => {
    const groups = {};

    selected.value.forEach((id) => {
        const table = tables.value.find((item) => item.id === id);
        if (!table) return;

        if (!groups[table.price]) {
            groups[table.price] = { price: table.price, qty: 0 };
        }
        groups[table.price].qty += table.seats;
    });

    return Object.values(groups)
        .map((group) => ({ ...group, sum: group.qty * group.price }))
        .sort((a, b) => b.price - a.price);
});

const total = computed(() =>
    order.value.reduce((sum, row) => sum + row.sum, 0),
);

const legend = computed(() => {
    const types = {};
    tables.value.forEach((table) => {
        types[table.type] = table.price;
    });
    return Object.entries(types).map(([type, price]) => ({ type, price }));
});

const onSubmit = handleSubmit((submitValues) => {
    if (!selected.value.length) return;

    console.log({ ...submitValues, total: total.value });
    alert(`Билеты забронированы. Сумма: ${total.value} ₽`);
});
</script>

<style lang="less">
.event__reserve {
    box-sizing: border-box;
    width: 100%;
    max-width: 1414px;
    margin: 0 auto 120px;
    padding: 0 40px;

    @media @bw1020 {
        padding: 0 30px;
        margin-bottom: 70px;
    }

    @media @bw768 {
        padding: 0 20px;
    }
}

.reserve {
    display: grid;
    gap: 65px 11%;
    grid-template-columns: 405px calc(89% - 405px);
    grid-template-areas:
        "checks scheme"
        "order legend";
    width: 100%;

    @media @bw1340 {
        gap: 65px 6.5%;
        grid-template-columns: 340px calc(93.5% - 340px);
    }

    @media @bw1020 {
        gap: 60px;
        grid-template-columns: auto 390px;
        grid-template-areas:
            "scheme scheme"
            "checks legend"
            "checks order";
    }

    @media @bw768 {
        grid-template-columns: 100%;
        grid-template-areas:
            "scheme"
            "legend"
            "checks"
            "order";
    }

    &__section-title {
        margin: 0 0 20px;
        font-size: 18px;
        font-weight: 700;
    }

    &__checks {
        grid-area: checks;
        display: flex;
        flex-direction: column;
    }

    &__check {
        margin-top: 10px;
    }

    &__scheme-title {
        margin: 0 auto 40px;
        padding: 6px 56px;
        background-color: @black;
        color: @white;
        text-align: center;
    }

    &__scheme {
        grid-area: scheme;
        display: flex;
        flex-direction: column;
        justify-content: center;

        &-wrapper {
            position: relative;
            width: 100%;

            &::after {
                content: "";
                display: block;
                width: 100%;
                padding-top: 51.15384%;
            }
        }
    }

    &__scene {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
    }

    &__order {
        grid-area: order;
        display: flex;
        flex-direction: column;
        justify-content: center;
    }

    &__tickets {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        margin-bottom: 18px;
    }

    &__sum {
        font-weight: 600;
    }

    &__empty {
        margin-bottom: 18px;
    }

    &__total {
        display: flex;
        justify-content: center;
        gap: 30px;
        margin: 0 auto 53px;
        font-size: 20px;
        font-weight: 600;
    }

    &__submit {
        width: 100%;
        font-family: @font1;
        font-size: 16px;
        font-style: normal;
        font-weight: 600;
        line-height: normal;
    }

    &__legend {
        grid-area: legend;
        display: flex;
        flex-direction: column;
        justify-content: right;
        text-align: right;

        @media @bw768 {
            justify-content: left;
            text-align: left;
        }
    }
}

.legend {
    &__cost {
        display: flex;
        justify-content: right;
        align-items: center;
        margin-bottom: 15px;

        @media @bw768 {
            justify-content: left;
        }

        &-el {
            font-size: 14px;
        }
    }

    &__rect {
        width: 24px;
        height: 24px;
        margin-right: 9px;
    }

    .rect-red {
        background-color: @red_dark;
    }

    .rect-black {
        background-color: @black;
    }

    &__title {
        margin: 25px 0 23px;
        font-size: 18px;
        font-weight: 600;
    }

    &__circle {
        width: 23px;
        height: 23px;
        margin-right: 20px;
        border-radius: 50%;
        background-color: transparent;
    }

    .circle-red {
        position: relative;
        border: 1px solid @red_dark;

        @media @bw768 {
            margin-left: 12px;
        }

        &::after {
            content: "";
            position: absolute;
            right: 11px;
            top: -0.5px;
            width: 23px;
            height: 23px;
            border-radius: 50%;
            border: 1px solid @black;
        }
    }

    .circle-gray {
        margin-right: 30px;
        background-color: lightgray;
    }
}
</style>