<script lang="ts">
    interface Props {
        value?: string;
        placeholder?: string;
        label?: string;
        style?: string;
    }

    // TODO
    // 1. accept the above props
    // 2. make value bindable
</script>

<div id="inputHolder" {style}>
    <!-- TODO make a label here -->
    <!-- TODO make a text input, remember to bind the value -->
</div>

<style>
    input {
        border: var(--focus) 2px solid;
        border-radius: 5px;
        background-color: var(--fg0);
        padding: 0.5rem;
        margin: 0.25rem;

        outline: 0;

        flex:1;
    }

    #inputHolder {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
</style>
