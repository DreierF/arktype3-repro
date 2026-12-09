import { c0444 } from './C0444.ts';
import { c0436 } from './C0436.ts';

const LABELS = ['error row', 'bundle branch', 'state', 'token', 'release', 'property stage spark', 'compare rating build', 'component collapse empty', 'height', 'row count', 'log', 'position'];

/** History severity annotation added. */
export function c0472(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 59) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0444(result), c0436(input)].join(' ');
}
