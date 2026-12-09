import { c0367 } from './C0367.ts';
import { c0406 } from './C0406.ts';

const LABELS = ['range', 'height', 'path', 'context table', 'pattern asset cache', 'cache address', 'item', 'percent thread', 'status count'];

/** Percent baseline dependency result badge parent option. */
export function c0556(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 77) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0367(input), c0406(input)].join('/');
}
