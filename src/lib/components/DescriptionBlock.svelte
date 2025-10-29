<!-- src/lib/components/DescriptionBlock.svelte -->
<script>
  export let text = "Your descriptive paragraph goes here.";
</script>

<div class="word-break-normal w-full flex justify-center text-center">
  <p class="max-w-2xl text-lg text-gray-600 white-space-pre-line">{@html text}</p>
  
</div>

