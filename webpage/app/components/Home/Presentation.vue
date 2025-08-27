<script setup lang="ts">
const { firstName, lastName } = useNameVariants();

const query = groq`*[_type == 'about' && languageCode == $languageCode][0]{
    overview,
}`;
const { data: about } = await useFetchContent<About>(query);
</script>

<template>
    <div class="grid grid-cols-1 md:grid-cols-2 pt-12 md:pt-24">
        <div>
            <img src="@/assets/img/man-with-dog.png" class="mx-auto">
        </div>
        <div class="flex flex-col gap-5 md:text-right md:order-first">
            <h3 class="flex flex-col">
                <span class="font-bold text-2xl">
                    {{ firstName }}
                </span>
                <span class="font-black text-5xl">
                    {{ lastName }}
                </span>
            </h3>
            <div>
                <SharedPortableText :text-block="about?.overview" format="tech" />
            </div>
        </div>
    </div>
</template>
