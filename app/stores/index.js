export const useStore = defineStore("index", () => {

    const navActive = ref(false);

    const modal = reactive({
        getOffer:false,
    });

    const getModal = computed(() => Object.values(modal).find((item) => item));

    const closeModal = (name) => {
        modal[name] = false;
    };

    const openModal = (name) => {
        modal[name] = true;
    };

    return {
    navActive,
    modal,
    getModal,
    closeModal,
    openModal,
    };
});