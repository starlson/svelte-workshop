// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";
import { addDoc, arrayRemove, arrayUnion, collection, deleteDoc, doc, getDoc, getDocs, getFirestore, increment, onSnapshot, query, QueryDocumentSnapshot, setDoc, updateDoc } from "firebase/firestore";
import type { Todo } from "./types";

// https://firebase.google.com/docs/web/setup#available-libraries


// Your web app's Firebase configuration

const firebaseConfig = {
    // TODO, your firebase config here
};

// Initialize Firebase
export const firebase = initializeApp(firebaseConfig);
export const db = getFirestore(firebase)

/**
 * TODO - Read me
 * Some Firebase glossary
 * Collection - like a folder, containing many document
 * Document - a "file" containing JSON compatible data. Can also contain a collection of many documents
 *      -> any document can be identified by a path: db/collectionName/docName/colName/docName...
 * DocumentReference/docRef - a description of a document, without making any network request.
 *      -> generally you have make a docRef, then await doStuff(docRef) to operate on the document in db.
 * Snapshot - What the db looks like at a timeframe, so its possible by the time it reachs the client, its already out of date. (but this is the best we can do)
 */


export async function setTodoItem(todo: Todo) {
    // TODO
    // 1. make docRef to the todo iten in db
    // 2. call setDoc on it, using merge=true option.
    // https://firebase.google.com/docs/firestore/manage-data/add-data#set_a_document
}

export async function deleteTodoItem(todo: Todo) {
    // TODO
    // 1. get docRef of the doc to delete
    // 2. call deleteDoc on it
}


/**
 *
 * @param onChange - a callback containing todo items that changes in db.
 * @returns unsub, call this function to stop receiving updates.
 */
export function onTodoChange(onChange: (changes: Todo[]) => void) {
    // This bit is a lil complicated, so I'll provide it.

    // onSnapshot takes a query, in this case just the whole todo collection,
    // the calls the callback whenever content of the collection changes.
    const unsub = onSnapshot(query(collection(db, "todos")), snap => {
        // we'll handle the Snapshot change in here

        // TODO
        // 1. get the docChanges
        // 2. put it into a list of Todos
        // 3. call the onChange callback
    })

    return unsub;
}
