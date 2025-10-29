<!-- src/lib/components/HeadlineBlock.svelte -->
<script>
  export let text = "Your Headline Here";
</script>

<div class="w-full flex justify-center text-center">
  <h1 class="text-4xl md:text-5xl font-bold">{text}</h1>
</div>
