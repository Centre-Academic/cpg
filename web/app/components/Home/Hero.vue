<script setup lang="ts">
const { firstName, lastName } = useNameVariants();

const query = groq`*[_type == 'about' && languageCode == $languageCode][0]{
  overview,
}`;
const { data: about } = await useFetchContent<About>(query);
</script>

<template>
  <div class="relative h-[600px]">
    <div class="absolute inset-0">
      <div class="[&_img]:h-[--banner-height] [&_img]:w-screen [&_img]:object-cover [&:has(video)]:h-full [&:has(video)]:w-full [&_video]:object-cover">
        <video
          loop muted playsinline autoplay
          poster=""
          src="https://player.vimeo.com/progressive_redirect/playback/1074617155/rendition/1080p/file.mp4?loc=external&signature=72c73b593c7d05b6bb60664fae34973e72652638dde7d8087f2114b5c2ef9cc1"
          style="height:100%;width:100%"
          class="object-cover"
        />
        </div>
    </div>
    <div
      aria-hidden="true"
      class="absolute inset-0 z-2 bg-linear-to-b from-primary-300/40 to-primary-300"
    />
    <UContainer class="relative h-full z-3 flex flex-col justify-center lg:pt-20">
      <div class="w-full lg:w-3/5 mx-auto transition-[width]">
          <h1 class="font-bold text-2xl sm:text-3xl transition-[font-size]">
            {{ firstName }}
          </h1>
          <h2 class="font-black text-4xl sm:text-5xl transition-[font-size]">
            {{ lastName }}
          </h2>
          <div class="mt-5 text-xl font-light">
            <SharedPortableText :text-block="about?.overview" format="tech" />
          </div>
      </div>
    </UContainer>
  </div>
</template>
