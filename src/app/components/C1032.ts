import { c0920 } from './C0920.ts';

const LABELS = ['empty spark context', 'tag', 'context', 'event text score', 'language', 'item exterior', 'depth spark info', 'trend entry', 'card editor'];

/** Panel server model link channel condition file clock disabled. */
export function c1032(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 57) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0920(result)].join(': ');
}
