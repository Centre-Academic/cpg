<script setup lang="ts">
import type { NameVariants, AboutPersonal } from '~/app.types';

const { locale } = useI18n();

const nameVariants = useState<NameVariants>('nameVariants');

const { data, status } = await useSanityQuery<AboutPersonal>(groq`*[_type == 'about'][0]{
    'presentation': presentation[_key == $languageCode][0].value,
}`, {
    languageCode: locale,
});
</script>

<template>
    <div class="grid grid-cols-1 md:grid-cols-2 pt-12 md:pt-24">
        <div>
            <img src="@/assets/man-with-dog.png" class="mx-auto" />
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
                    {{ nameVariants.first }}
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
                    {{ nameVariants.last }}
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
                <SharedPortableText :v-if="status === 'success' && !!data" :text-block="data!.presentation" />
            </div>
        </div>
    </div>
</template>
