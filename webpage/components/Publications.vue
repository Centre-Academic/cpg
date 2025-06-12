<script setup lang="ts">
const mockPublications = [
    {
        title: 'Functional relevance based on the continuous Shapley value',
        authors: [
            'Pero Delicado',
            'Cristian',
        ],
        date: '2024',
        type: 'article',
        links: [
            { label: '', url: '', source: 'journal' },
            { label: '', url: '', source: 'orcid' },
        ]
    },
    {
        title: 'Multidimensional scaling for big data',
        authors: [
            'Pero Delicado',
            'Cristian',
        ],
        date: '2024',
        type: 'article',
        links: [
            { label: '', url: '', source: 'journal' },
        ]
    },
    {
        title: 'Interpreting Machine Learning Models for Survival Analysis: A Study of Cutaneous Melanoma Using the SEER Database',
        authors: [
            'Carlos',
            'Vero',
            'Cristian',
            'Pero Delicado',
        ],
        date: '2024',
        type: 'conference-paper',
        links: [
            { label: '', url: '', source: 'journal' },
        ]
    },
];

const icons = {
    journal: 'lucide:book-open',
    orcid: 'academicons:orcid',
}
</script>

<template>
    <div
        class="w-fit md:max-w-[70%] flex flex-col gap-3"
        v-motion
        :initial="{
            opacity: 0,
            y: 10,
        }"
        :visible="{
            opacity: 1,
            transition: {
                delay: 200,
            }
        }"
    >
        <div class="text-center">Publications</div>

        <div class="flex flex-col gap-2">
            <UCard
                v-for="(paper, index) in mockPublications"
                :key="index"
                :ui="{
                    root: 'ring-transparent shadow-md shadow-primary-400',
                }"
                class="flex flex-col"
            >
                <div>
                    <span class="font-semibold">{{ paper.title }}</span> ({{ paper.date }})
                </div>
                <div>
                    <span class="italic">{{ paper.authors.join(' - ') }}</span>
                </div>
                <div class="flex flex-row justify-end gap-2 align-middle">
                    <div class="flex flex-row">
                        <UButton
                            v-for="(link, index) in paper.links"
                            :key="index"
                            :icon="icons[link.source]"
                            size="xl"
                            variant="ghost"
                            class="p-1"
                        />
                        </div>
                    <UBadge size="sm" variant="soft" class="rounded-full">{{ paper.type }}</UBadge>
                </div>
            </UCard>
        </div>

        <UButton
            label="View all"
            trailing-icon="lucide:chevrons-right"
            variant="ghost"
            class="place-self-end"
            to="/publications"
        />
    </div>
</template>