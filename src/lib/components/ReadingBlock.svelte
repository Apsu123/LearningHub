<script lang="ts">
    import DescriptionBlock from "./DescriptionBlock.svelte";
    import { finalText } from "../../store";
    import { get } from "svelte/store";
    import TextAreaCard3 from "./TextAreaCard3.svelte";

/**
 * "fixed inset-0 flex items-center justify-center bg-gray-50 z-50">
w-full flex items-center justify-center bg-gray-50 z-50">
 */
    import { onDestroy } from "svelte";
    let text: string;

    const unsubscribe = finalText.subscribe(value => {
        text = value;
    });

    onDestroy(unsubscribe);

</script>

<!-- ReadingBlock.svelte -->
<div class="flex items-center justify-center h-screen bg-gray-50 z-50">
    <div class="w-[1500px] px-8 py-8 bg-white rounded-lg shadow-lg">
        <p class="text-2xl leading-relaxed font-serif text-gray-900">
                        {@html text}
        </p>
    </div>
</div>
