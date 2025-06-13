<template>
    <UApp>
        <div class="flex flex-col min-h-dvh">
            <LayoutHeader />

            <div class="flex-grow-1">
                <slot />
            </div>

            <LayoutFooter />
        </div>
    </UApp>
</template>
