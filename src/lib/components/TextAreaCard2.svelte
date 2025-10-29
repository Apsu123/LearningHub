<script lang="ts">
	import HeadlineBlock from './HeadlineBlock.svelte';
	import { text, finalText, obj } from '../../store';
	import { get } from 'svelte/store';
	import { Replace } from '../../replace';

	let button_txt = "Send Text";

	let color = "bg-gray-700";
	let hover = "bg-gray-800"

	function myFunction(x: string) {
		let dict = JSON.parse(get(obj));
		console.log(typeof(dict), typeof(x));
		let definition = dict[x];
		alert(`${x} : ${definition}`);
	}

	if (typeof window !== 'undefined') {
		(window as any).myFunction = myFunction;
	}

	function handleClick() {
		let dict = JSON.parse(get(obj));
		finalText.set(Replace(get(text), dict));
		console.log(Object.keys(dict));
		button_txt = "DONE"
		color = "bg-green-500";
		hover = "bg-green-600";
	}

	function handlePaste(event: ClipboardEvent) {
		const pasted = event.clipboardData?.getData('text') || '';
		// Combine with existing value or replace
		text.set(pasted);

		// Prevent default paste behavior to avoid double content
		event.preventDefault();
	}
</script>

<div class="flex flex-col gap-8">
	<HeadlineBlock text="Text"></HeadlineBlock>

	<textarea
		bind:value={$text}
		on:paste={handlePaste}
		class="resize-manual h-180 w-full rounded border border-gray-400 p-2"
		placeholder="Copy your text here..."
	></textarea>

	<button class="rounded {color} py-2 text-white hover:{hover}" on:click={handleClick}>
		{button_txt}
	</button>
</div>
