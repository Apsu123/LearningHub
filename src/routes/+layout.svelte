
<script>
  import '../app.css';
  let { children } = $props();
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import ReadingBlock from '$lib/components/ReadingBlock.svelte';
</script>

<Header />
{@render children()}
<ReadingBlock/>
<Footer />
