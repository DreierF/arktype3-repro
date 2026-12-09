import { c0276 } from './C0276.ts';

const LABELS = ['chart widget search', 'revision', 'item event progress', 'input', 'filter header count', 'profile tooltip', 'trend plugin identifier', 'line', 'language preview severity', 'menu folder', 'list marker channel'];

/** Position tag panel. */
export function c0284(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0276(input)].join('/');
}
