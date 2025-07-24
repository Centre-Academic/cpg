<script setup lang="ts">
const { locale } = useI18n();

const { firstName, lastName } = useNameVariants();

const about = useState<About>('about');

await callOnce('about', async () => {
    const { data, error } = await useSanityQuery<About>(groq`*[_type == 'about' && languageCode == $languageCode][0]{
        overview,
    }`, {
        languageCode: locale,
    });

    if (error.value) {
        console.error(error.value);
    } else if (!data.value) {
        console.warn('Empty data returned on `about` query.');
    } else {
        about.value = data.value;
    }
});
</script>

<template>
    <div class="grid grid-cols-1 md:grid-cols-2 pt-12 md:pt-24">
        <div>
            <img src="@/assets/img/man-with-dog.png" class="mx-auto" />
        </div>
        <div class="flex flex-col gap-5 md:text-right md:order-first">
            <h3 class="flex flex-col">
                <span
                    class="font-bold text-2xl"
                    v-motion
                    :initial="{
                        opacity: 0,
                        x: -10,
                    }"
                    :enter="{
                        opacity: 1,
                        x: 0,
                        transition: {
                            duration: 500,
                        },
                    }"
                >
                    {{ firstName }}
                </span>
                <span
                    class="font-black text-5xl"
                    v-motion
                    :initial="{
                        opacity: 0,
                        x: -10,
                    }"
                    :enter="{
                        opacity: 1,
                        x: 0,
                        transition: {
                            delay: 200,
                            duration: 500,
                        },
                    }"
                >
                    {{ lastName }}
                </span>
            </h3>
            <div
                v-motion
                :initial="{
                    opacity: 0,
                    y: 10,
                }"
                :enter="{
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: 700,
                    },
                }"
            >
                <SharedPortableText :text-block="about.overview" />
            </div>
        </div>
    </div>
</template>
