import { c0373 } from './C0373.ts';

const LABELS = ['cache key parent', 'channel snapshot', 'flag rule pattern', 'mode empty editor', 'baseline expand', 'import', 'flag baseline message', 'selection anchor server', 'column name position'];

/** Baseline file scope cover input document field status. */
export function c0460(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 74) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0373(input)].join(' ');
}
