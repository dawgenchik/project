<template>
    <section class="contacts">
        <div class="contacts__block">
        <div class="contacts__inf">
            <div class="contacts__el">
            <div class="contacts__svg">
                <SvgIcon name="location" width="28" height="28" />
            </div>
            <div class="contacts__el-text">
                <p class="contacts__el-title">Томск,<br />Красноармейская 146</p>
                <p>2 этаж</p>
                <p>оф. 206</p>
            </div>
            </div>

            <div class="contacts__el">
            <div class="contacts__svg">
                <SvgIcon name="home" width="28" height="28" />
            </div>
            <div class="contacts__el-text">
                <p class="contacts__el-title">Отдел аренды</p>
                <a href="tel:+73822907256">(3822) 90-72-56</a>
                <a href="mailto:idat@tusur.ru">idat@tusur.ru</a>
            </div>
            </div>

            <div class="contacts__el">
            <div class="contacts__svg">
                <SvgIcon name="star" width="28" height="28" />
            </div>
            <div class="contacts__el-text">
                <p class="contacts__el-title">Отдел мероприятий</p>
                <a href="tel:+73822907256">(3822) 90-72-56</a>
                <a href="mailto:idat@tusur.ru">idat@tusur.ru</a>
            </div>
            </div>
        </div>

        <div class="contacts__map-container">
            <div class="contacts__map">
            <TheMap />
            </div>
        </div>
        </div>
    </section>
</template>

<style lang="less">
    .contacts {
        box-sizing: border-box;
        width: 100%;
        max-width: 1400px;
        margin: 120px auto 150px;
        padding: 0 30px;
        @media @bw1020 {
            margin: 80px auto 100px;
        }
        @media @bw650 {
            margin: 60px auto 80px;
        }

        &__block {
        width: 100%;
        height: 493px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 115px;
        @media @bw1020 {
            flex-direction: column-reverse;
            height: auto;
            gap: 0;
        }
        }

        &__inf {
        display: flex;
        flex-direction: column;
        height: 100%;
        justify-content: space-between;
        margin: 20px 0;
        @media @bw1020 {
            flex-direction: row;
            margin: 100px 0 0 0;
            width: 100%;
        }
        @media @bw650 {
            flex-direction: column;
            margin: 60px 0 0 0;
        }
        }

        &__el {
        display: flex;
        align-items: center;
        @media @bw1020 {
            flex-direction: column;
            height: auto;
            width: 33.33333%;
        }
        @media @bw650 {
            flex-direction: row;
            width: 100%;
            margin-bottom: 45px;
        }

        &-text {
            display: flex;
            flex-direction: column;
            justify-content: center;
            margin-left: 54px;
            @media @bw1020 {
            align-items: center;
            text-align: center;
            margin: 0;
            }
            @media @bw650 {
            margin-left: 30px;
            align-items: start;
            text-align: start;
            }
            & > a,
            & > p {
            margin: 5px 0 0;
            color: @black;
            text-decoration: none;
            @media @bw650 {
                font-size: 14px;
                margin-top: 0;
            }
            }
        }

        &-title {
            font-size: 20px;
            font-weight: 600;
            margin-bottom: 5px;
            @media @bw1020 {
            font-size: 18px;
            font-weight: 700;
            }
            @media @bw650 {
            font-size: 14px;
            font-weight: 600;
            }
        }
        }

        &__svg {
        display: flex;
        align-items: center;
        justify-content: center;
        flex: none;
        min-width: 110px;
        min-height: 110px;
        background-color: @black;
        color: @red;
        @media @bw650 {
            min-width: 65px;
            min-height: 65px;
        }
        }

        &__map {
        position: relative;
        width: 100%;
        height: 100%;
        @media @bw1020 {
            aspect-ratio: 708 / 463;
        }
        &-container {
            max-width: 752px;
            max-height: 493px;
            width: 100%;
            height: 100%;
        }
        }
    }
</style>