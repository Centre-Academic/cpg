<script setup lang="ts">
import { Heading, Html, Head, Container, Section, Tailwind, Style } from '@vue-email/components';

const dayjs = useDayjs();

defineProps<{
    title: string;
    email: string;
    subject: string;
    body: string;
}>();
</script>

<template>
    <Tailwind
    >
    <Html lang="es">
        <Head>
            <Style>
                body {
                    color: oklch(37.2% 0.044 257.287);
                }
            </Style>
        </Head>
        <Container class="text-slate-600">
            <Heading>{{ title }}</Heading>

            <table class="w-full p-3 rounded-lg bg-slate-200">
                <colgroup>
                    <col span="1" class="w-[15%]">
                    <col span="1" class="w-[85%]">
                </colgroup>

                <tbody valign="top">
                    <tr>
                        <td class="font-semibold">From</td>
                        <td>{{ email }}</td>
                    </tr>
                    <tr>
                        <td class="font-semibold">Subject</td>
                        <td>{{ subject }}</td>
                    </tr>
                    <tr>
                        <td class="font-semibold">Body</td>
                        <td>{{ body }}</td>
                    </tr>
                </tbody>
            </table>

            <Section class="text-center text-sm mt-1">
                Consent accepted at {{ dayjs().format('YYYY-MM-DD, HH:mm:ss ([GMT]Z)') }}
            </Section>
        </Container>
    </Html>
    </Tailwind>
</template>
