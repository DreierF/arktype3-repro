import { c2573 } from './C2573.ts';
import { c2584 } from './C2584.ts';
import { c2460 } from './C2460.ts';

const LABELS = ['error party entry', 'flag', 'line flag method', 'format', 'disabled', 'config score', 'method severity data'];

/** Reason export key. */
export function c2632(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2573(label), c2584(result.slice(1)), c2460(result)].join('-');
}
