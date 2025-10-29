<script lang="ts">
    import ReadingBlock from "$lib/components/ReadingBlock.svelte"
    import { get } from "svelte/store";
    import { finalText } from "../../store";

    let text = "Your text will appear here";

</script>

<div>
    <ReadingBlock />
</div>

