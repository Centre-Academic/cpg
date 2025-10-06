import type { AsyncDataOptions } from '#app';

export const useFetchContent = <DataType>(
    query: string,
    params: Record<string, unknown> = {},
    options: AsyncDataOptions<DataType> = {},
) => {
    const { locale } = useI18n();
    const { payload } = useNuxtApp();

    return useSanityQuery(
        query,
        {
            languageCode: locale.value,
            ...params,
        },
        {
            getCachedData: key => payload.data[key],
            ...options,
        },
    );
};
