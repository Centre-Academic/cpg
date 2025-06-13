<script setup lang="ts">
const mockPublications = [
    { row: {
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
},
    { row: {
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
},
    { row: {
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
},
];

const columns = [
    {
        accessorKey: 'row',
        cell: ({ cell }) => {
            const data = cell.getValue();
            return data.title;
        },
    }
];

</script>

<template>
    <UContainer>
        <UTable :data="mockPublications" :columns="columns" />
    </UContainer>
</template>
