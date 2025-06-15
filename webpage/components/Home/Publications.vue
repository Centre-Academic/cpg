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
        class="w-fit sm:max-w-[70%] flex flex-col gap-3"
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
            <PublicationCard
                v-for="(paper, index) in mockPublications"
                :key="index"
                v-bind="paper"
            />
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