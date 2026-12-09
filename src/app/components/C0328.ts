import { c0167 } from './C0167.ts';

const LABELS = ['category', 'export author button', 'hidden', 'task date'];

/** Rating log state item default note loading collapse branch. */
export function c0328(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 60) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0167(result)].join('/');
}
