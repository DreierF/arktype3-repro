import { c2783 } from './C2783.ts';
import { c2937 } from './C2937.ts';
import { c2801 } from './C2801.ts';

const LABELS = ['baseline release baseline', 'marker node', 'origin role entry', 'total expand log'];

/** Reason header stage score exterior detail directory. */
export function c2964(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 40) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2783(label), c2937(result.slice(1)), c2801(label)].join(' ');
}
