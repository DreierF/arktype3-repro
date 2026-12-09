import { c2494 } from './C2494.ts';
import { c2642 } from './C2642.ts';

const LABELS = ['data', 'snapshot', 'chart', 'depth version', 'tag', 'count element report', 'user', 'disabled release type', 'scope spark line'];

/** Data error header branch meter clock figure. */
export function c2668(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 76) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2494(result), c2642(result)].join('-');
}
