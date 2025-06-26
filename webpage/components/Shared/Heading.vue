<script setup lang="ts">
defineProps<{
    title: string;
}>();
</script>

<template>
    <div class="text-center font-stretch-expanded font-bold text-lg text-primary-600">
        {{ title }}
    </div>
</template>
