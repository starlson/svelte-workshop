
// Typescript types for a todo item
export interface Todo {
    id: string;
    title: string;
    done: boolean;
}

// Note that this file is in the $lib folder
// to import, simply do import {...} from "$lib/folder/file.ts"
// $lib here is a typescript path alias. Usually nextjs use @
// as the default alias.