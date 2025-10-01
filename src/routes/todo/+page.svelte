<script lang="ts">
    import Button from "$lib/components/Button.svelte";
    import TextInput from "$lib/components/TextInput.svelte";
    import TodoItem from "$lib/components/TodoItem.svelte";
    import { onTodoChange, setTodoItem } from "$lib/firebase";
    import type { Todo } from "$lib/types";

    // Some placeholder items, we can delete these once networking is done.
    let todoList: { [id: string]: Todo } = $state({
        "1": {
            id: "1",
            title: "Prep workshop note",
            done: true,
        },
        "2": {
            id: "2",
            title: "Prep workshop demo",
            done: false,
        },
        "3": {
            id: "3",
            title: "Sleep",
            done: false,
        },
    });

    // TODO decalre state for title and filter

    // TODO use $derived.by to filter

    function addTodoItem() {
        // TODO add the current todo item, use crypto.uuid for a unique id.
    }

    function deleteTodoItem(id: string) {
        // TODO delete a item using this id
    }

    function updateTodoItem(todo: Todo) {
        // TODO update a todo item, needed for db integration.
    }

    // TODO, when doing db integration, use $effect here to subscribe to db changes.
</script>

<h1>My TODO List</h1>

<div style="display: flex; flex-direction:column; width:400px;">

    <!-- TODO, make a TextInput for filtering -->

    <div class="hori">
        <!-- TODO make a textinput for todo title -->

        <!-- TODO make a button a add a new todoItem -->
    </div>
</div>

<div class="todoList">

    <!-- TODO write a #each loop here to display each todo item -->

    <!-- TODO in loop, display TodoItem component, and bind the todo item to the object. -->
</div>

<!-- Import and put the TodoList Component here, and give it the list of todoItems. -->

<style>
    .hori {
        display: flex;
        gap: 0.5rem;
    }
    .todoList {
        display: flex;
        flex-direction: column-reverse;
        gap: 0.5rem;
    }
</style>
