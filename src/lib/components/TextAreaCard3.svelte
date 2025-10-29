<script lang="ts">
	import HeadlineBlock from './HeadlineBlock.svelte';
	import DescriptionBlock from './DescriptionBlock.svelte';
	import ReadingBlock from './ReadingBlock.svelte';
	import { finalText } from '../../store';
	import { get } from 'svelte/store';

	let test = "Your text will appear here";

	function handleClick() {
    //GO TO READING MODE

	test = get(finalText);
	window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}


</script>

<div class="flex flex-col gap-8">
	<HeadlineBlock text="Final text"></HeadlineBlock>
	<DescriptionBlock text = {test}/>

	<button class="rounded bg-gray-700 py-2 text-white hover:bg-gray-800" on:click={handleClick}>
		Finish Your Text
	</button>

</div>

