import { c2260 } from './C2260.ts';

const LABELS = ['category', 'sort', 'report author', 'anchor time', 'address description task'];

/** Section view canvas. */
export function c2324(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 68) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2260(input)].join(': ');
}
