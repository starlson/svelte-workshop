<script lang="ts">
    import type { Snippet } from "svelte";

    interface Props {
        disabled?: boolean;
        style?: string;
        onclick: () => void;
        children: Snippet;
    }

    // TODO
    // write the missing code to:
    // 1. accept props
    // 2. Make a button
    // 3. apply the props to the button
    // 4. render the children Snippet.

</script>



<style>
    button {
        border: var(--focus) 2px solid;
        border-radius: 5px;
        background-color: var(--fg0);
        padding: 0.4rem 0.5rem;
        margin: 0.25rem 0.25rem;

        transition: all ease-out 250ms;
    }

    button:hover {
        transform: scale(1.05);
        box-shadow: 0 0 10px 5px var(--fg0);
    }

    button:active {
        transform: scale(0.96);
        filter: brightness(0.95);
    }

    .disabled {
        filter: brightness(0.6);
        pointer-events: none;
    }
</style>
