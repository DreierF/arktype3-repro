import { c2357 } from './C2357.ts';
import { c2391 } from './C2391.ts';
import { c2363 } from './C2363.ts';

const LABELS = ['change marker server', 'author spark widget', 'note', 'style figure row'];

/** Loading flag dialog card figure area range tree toggle. */
export function c2524(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 43) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2357(result), c2391(result.slice(1)), c2363(result)].join(': ');
}
