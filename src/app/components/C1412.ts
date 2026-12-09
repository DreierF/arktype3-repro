import { c1337 } from './C1337.ts';

const LABELS = ['warning node limit', 'content', 'default document', 'rating', 'text exterior', 'added', 'tag component', 'author empty', 'document test', 'data plugin', 'task tag scope'];

/** Parent marker cache build release hidden column check branch. */
export function c1412(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 61) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1337(result.slice(1))].join('-');
}
