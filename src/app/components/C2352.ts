import { c2256 } from './C2256.ts';

const LABELS = ['data total size', 'uptake', 'toggle bundle order', 'author project language'];

/** Exterior anchor history archive warning. */
export function c2352(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 74) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2256(result.slice(1))].join('-');
}
