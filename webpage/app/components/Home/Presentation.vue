<script setup lang="ts">
const { firstName, lastName } = useNameVariants();

const query = groq`*[_type == 'about' && languageCode == $languageCode][0]{
    overview,
}`;
const { data: about } = await useFetchContent<About>(query);
</script>

<template>
        <div class="w-full lg:w-3/4 mx-auto rounded-lg sm:rounded-2xl p-[1.5px] sm:p-[2.5px] bg-gradient-to-b from-primary-700 to-transparent to-40% transition-[width] duration-300">
            <UContainer class="p-4 sm:px-4 lg:px-4 rounded-[calc(0.5rem-1.5px)] sm:rounded-[calc(1rem-3px)] bg-linear-178 sm:bg-linear-180 from-primary-200 from-20% sm:from-35% to-transparent to-75%">
                <h1 class="font-bold text-2xl sm:text-3xl transition-[font-size]">
                    {{ firstName }}
                </h1>
                <h2 class="font-black text-4xl sm:text-5xl transition-[font-size]">
                    {{ lastName }}
                </h2>
                <div class="mt-4">
                    <SharedPortableText :text-block="about?.overview" format="tech" />
                </div>
            </UContainer>
        </div>
</template>
