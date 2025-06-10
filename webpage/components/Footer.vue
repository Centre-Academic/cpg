<template>
    <footer class="absolute bottom-0 right-0 left-0
        bg-radial-[farthest-side_at_bottom_right] from-primary-700 from-50% to-transparent to-95%"
    >
        <div class="h-40 px-5 py-2 flex flex-row justify-end items-end gap-3 text-primary-950">
            <a href="https://orcid.org/0000-0001-9518-4874" target="_blank" title="Cristian Pachón-García - ORCID">
                <font-awesome :icon="['fab', 'orcid']" class="fa-2x" />
            </a>
            <a href="https://scholar.google.com/citations?user=FmnaUGAAAAAJ" target="_blank" title="Cristian Pachón-García - Google Scholar">
                <font-awesome :icon="['fab', 'google-scholar']" class="fa-2x" />
            </a>
            <a href="https://github.com/pachoning" target="_blank" title="pachoning (Cristian Pachón García) · GitHub">
                <font-awesome :icon="['fab', 'github']" class="fa-2x" />
            </a>
            <a href="https://x.com/pachoning_" target="_blank" title="Cristian Pachón García (@pachoning_) / X">
                <font-awesome :icon="['fab', 'twitter']" class="fa-2x" />
            </a>
            <a href="mailto:cc.pachon@gmail.com" target="_blank" title="Email me!">
                <font-awesome :icon="['fas', 'envelope']" class="fa-2x" />
            </a>
        </div>
    </footer>
</template>
