
import { writable, get } from 'svelte/store';

export const text = writable("");
export const dictionary = writable("");

export const finalText = writable("Your final text will appear here");

export let obj = writable("");