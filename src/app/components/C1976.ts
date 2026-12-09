import { c1841 } from './C1841.ts';
import { c1844 } from './C1844.ts';

const LABELS = ['button check category', 'button plugin date', 'duration', 'clock info identifier', 'status figure', 'step input', 'action', 'badge scope check', 'result', 'step range'];

/** Owner unit address percent test document type toggle. */
export function c1976(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 54) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1841(result), c1844(label)].join(': ');
}
