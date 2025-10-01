<script lang="ts">
    import type { Todo } from "$lib/types";
    import Button from "./Button.svelte";
    import { fly } from "svelte/transition";

    interface Props {
        todo: Todo;
        onDelete: () => void;
        onChange: () => void;
    }

    // TODO accept props
</script>

<!-- TODO apply a transition to todoItem: fly, fade, blur, scale, slide -->
<div class="todoItem" >
    <!-- TODO make a checkbox -->


    <!-- TODO make a div for the todo title, toggle done class -->

    <!-- TODO make a delete button here, here's a trash emoji btw: 🗑️ -->

</div>

<style>
    .todoItem {
        padding: 1rem;
        border: 2px solid var(--focus);
        background-color: var(--bg1);

        min-width: 400px;
        max-width: 400px;

        display: flex;
        flex-direction: row;
        align-items: center;
    }

    .done {
        text-decoration: line-through;
    }

    input[type="checkbox"] {
        scale: 1.5;
        margin: 0.5rem;
    }
</style>
