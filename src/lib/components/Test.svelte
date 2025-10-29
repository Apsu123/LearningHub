<script lang="ts">
  export let text: string;
  export let targetWord:string;
  export let onWordClick: (word:string) => void;

  // Replace target word with link, using HTML
  const htmlText = text.replace(
    targetWord,
    `MUAAHAHHA<a href="#" on:click="handleClick" class="text-blue-500 underline">${targetWord}</a>`
  );

  function handleClick(event: MouseEvent) {
    event.preventDefault();
    onWordClick?.(targetWord);
  }
</script>

<!-- Render with {@html} and handle delegation -->
<div
  class="prose"
  on:click|preventDefault={(e) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'A') {
      handleClick(e as MouseEvent);
    }
  }}
>
  {@html htmlText}
</div>
