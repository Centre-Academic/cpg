<template>
    <UApp>
        <div class="min-h-dvh bg-radial-[at_0%_0%] from-primary-700 via-primary-950 via-20% to-transparent to-50%">
            <!-- <LayoutHeader /> -->

            <slot />

            <Footer />
        </div>
    </UApp>
</template>

<style lang="css">
body {
    background-color: var(--color-neutral-300);
}
</style>
