import { c0565 } from './C0565.ts';
import { c0658 } from './C0658.ts';
import { c0663 } from './C0663.ts';

const LABELS = ['total language', 'range', 'type', 'added component limit', 'status test unit', 'archive name', 'rating figure'];

/** Model clock anchor folder import element archive rating. */
export function c0724(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 29) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0565(input), c0658(result.slice(1)), c0663(result)].join(' ');
}
