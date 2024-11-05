<script setup>
  onMounted(() => {
    const tl = useGsap.timeline();

    tl
      .from('#name', { x: -800, opacity: 0, duration: 1 })
      .from('#title', { x: -800, opacity: 0, duration: 1 }, '-=50%');
  });
</script>

<template>
  <div class="container mx-auto flex flex-row justify-end pt-24 pb-44">
    <div class="basis-2/5 -mr-32 z-10 pt-24 flex flex-col gap-4 items-end">
      <div id="name" class="text-3xl py-2 px-3 bg-primary-300 rounded-full w-fit">Cristian Pachón García</div>
      <div id="title" class="text-xl py-2 px-3 bg-primary-300 rounded-full w-fit">Ph. D. Student in Statistics and Operations Research</div>
    </div>
    <div class="basis-3/5">
      <img src="../assets/man-with-dog.png" width="80%" />
    </div>
  </div>
</template>
