import { c0749 } from './C0749.ts';

const LABELS = ['meter directory', 'sort error', 'error card comment', 'meter button branch', 'rating', 'module badge baseline', 'model note', 'cache position trend', 'toggle', 'album status', 'time'];

/** Position icon width identifier. */
export function c0752(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 41) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0749(label)].join('-');
}
