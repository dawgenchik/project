export const useBaseUrl = () => {
    const base = useRuntimeConfig().app.baseURL;
    return (path) => base + String(path).replace(/^\//, "");
};