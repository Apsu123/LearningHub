<script>
  export let playing = true;
</script>




<div class="w-full flex justify-center">
  {#if playing}
  <p>processing...</p>
  <img src="frog-spin.gif" alt="Computer man" style="width:100px;height:100px;" />
{/if}
</div>