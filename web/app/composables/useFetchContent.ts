import type { UseSanityQueryOptions, SanityQueryResponse } from '@nuxtjs/sanity/runtime/types.js';

export const useFetchContent = <DataType>(
    query: string,
    params: Record<string, unknown> = {},
    options: UseSanityQueryOptions<SanityQueryResponse<DataType | null>> = {},
) => {
    const { locale } = useI18n();
    const { payload } = useNuxtApp();

    return useSanityQuery<DataType>(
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
