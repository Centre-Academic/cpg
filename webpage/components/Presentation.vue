<script setup lang="ts">
onMounted(() => {
    const tl = useGsap.timeline();

    tl
        .from('#name', { x: -800, opacity: 0, duration: 1 })
        .from('#title', { x: -800, opacity: 0, duration: 1 }, '-=50%');
});
</script>

<template>
    <div class="container flex flex-row justify-end py-24">
        <div class="basis-2/5 -mr-32 z-10 pt-24 flex flex-col gap-4 items-end">
            <div id="name" class="text-3xl py-2 px-5 bg-primary-300 rounded-full w-fit titles sm:text-gray-600">Cristian Pachón García</div>
            <div id="title" class="text-md py-2 px-5 bg-primary-300 rounded-full w-fit titles">Ph. D. Student in Statistics and Operations Research</div>
        </div>
        <div class="basis-3/5">
            <img src="../assets/man-with-dog.png" width="80%" />
        </div>
    </div>
</template>

<style scoped>
.titles {
    background-image: radial-gradient(100% 100% at top right, var(--color-primary-200) 0, var(--color-primary-400) 100%);
    box-shadow: var(--color-primary-800) 0px -2px 5px inset, var(--color-primary-200) 0px 2px 5px inset;
}
</style>