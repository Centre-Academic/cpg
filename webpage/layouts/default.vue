<template>
    <UApp>
        <div class="flex flex-col min-h-dvh">
            <Header />

            <div class="flex-grow-1">
                <slot />
            </div>

            <Footer />
        </div>
    </UApp>
</template>
