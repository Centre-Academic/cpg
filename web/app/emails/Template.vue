<script setup lang="ts">
defineProps<{
  title: string;
  email: string;
  subject: string;
  body: string;
  timestamp: string;
}>();
</script>

<template>
  <EHtml>
    <ESubject>{{ title }}</ESubject>

    <EHead />

    <EBody style="color: #334155; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', 'Noto Sans', Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji';">

      <EPreview>{{ title }}: {{ subject }}</EPreview>

      <EContainer>

        <EHeading>{{ title }}</EHeading>

        <EContainer style="background-color: #e2e8f0; padding: 10pt; border-radius: 5pt">
          <EHeading as="h2" style="margin: 5px 0; font-size: 17px; font-weight: 600;">From</EHeading>
          <EText style="margin: 0">{{ email }}</EText>

          <EHr style="margin: 12px 0; border-color: #f8fafc" />

          <EHeading as="h2" style="margin: 5px 0; font-size: 17px; font-weight: 600;">Subject</EHeading>
          <EText style="margin: 0">{{ subject }}</EText>

          <EHr style="margin: 12px 0; border-color: #f8fafc" />

          <EHeading as="h2" style="margin: 5px 0; font-size: 17px; font-weight: 600;">Body</EHeading>
          <EText style="margin: 0">{{ body }}</EText>
        </EContainer>

        <EContainer class="text-center text-sm mt-1" style="margin-top: 7pt; text-align: center; font-size: small; color: #64748b;">
          Consent accepted at {{ timestamp }}
        </EContainer>

      </EContainer>

    </EBody>
  </EHtml>
</template>
