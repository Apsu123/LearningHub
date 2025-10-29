<script lang="ts">
	import { dictionary, finalText, obj } from '../../store';
	import HeadlineBlock from './HeadlineBlock.svelte';
	import { insertString } from '../../openrouter';

	import { Replace, swedishToFinnish } from '../../replace';

	import { get } from 'svelte/store';
	import { getModelResponse } from '../../openrouter';
	import { text } from '../../store';
	import DescriptionBlock from './DescriptionBlock.svelte';

	import PlayGif from './PlayGif.svelte';
	import { base } from '$app/paths';

	let temp = get(text)
	let loading = false;
	let wait_txt = "";

	let cooking = false;
	let base_str='I want you to create a json object of the following glossary. You should identify the term and its definition that match and make pairs of them. Ignore all signs other than characters. Example: glossary = {"apple":"a fruit", ... , } Here is the glossary:'

	async function handleClick() {
		//RETURNS THE CORRECT OBJECT
			if(cooking) {
		base_str = 'I want you to create a json object of the following ingredients. You should identify the ingredient and how much of it is needed, then match and make pairs of them. Ignore everything else but the ingredients and their amounts. Example: glossary = {"apple":"2 whole", "milk":"2 cups",..., } Here is the real glossary:'	
	}
		let user = insertString(base_str, $dictionary, 254);
		wait_txt = "processing...";
		loading = true;

		getModelResponse(user).then((responseText) => {
			// You can use the responseText here
			console.log('Stored response:', responseText);
			console.log(typeof responseText);
			obj.set(responseText);
			console.log(get(obj));
			wait_txt = "FINISHED";
			loading = false;
			dictionary.set(responseText);
		});
	}

	function handlePaste(event: ClipboardEvent) {
		const pasted = event.clipboardData?.getData('text') || '';
		// Combine with existing value or replace
		dictionary.set(pasted);

		// Prevent default paste behavior to avoid double content
		event.preventDefault();
	}



</script>

<div class="flex flex-col gap-8">
	<HeadlineBlock text="Dictionary" />
{#if loading}
	<PlayGif playing={loading}></PlayGif>
{/if}
<textarea
	bind:value={$dictionary}
	on:paste={handlePaste}
	class="resize-manual h-180 w-full rounded border border-gray-400 p-2"
	placeholder="Copy your dictionary here..."
></textarea>

<button class="rounded bg-gray-700 py-2 text-white hover:bg-gray-800" on:click={handleClick}>
	Send dictionary
</button>

<label class="inline-flex items-center cursor-pointer">
	<input
		type="checkbox"
		class="sr-only peer"
		bind:checked={cooking}
	>
	<div class="relative w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-red-600 dark:peer-checked:bg-green-600"></div>
	<span class="ms-3 text-lg font-medium text-gray-900 dark:text-gray-1000">Are you cooking?</span>
</label>

<HeadlineBlock text={wait_txt}/>
</div>
