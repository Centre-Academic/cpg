<template>
    <UApp>
        <div class="flex flex-col min-h-dvh bg-radial-[farthest-side_at_top_left] from-primary-950 from-20% via-primary-100 via-50% to-transparent to-90% bg-size-[auto_500px] bg-no-repeat">
            <div class="flex-grow-1">
                <slot />
            </div>

            <Footer />
        </div>
    </UApp>
</template>

<style lang="css">
body {
    background-color: var(--color-neutral-300);
}
</style>
