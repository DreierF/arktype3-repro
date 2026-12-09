import { c0059 } from './C0059.ts';
import { c0105 } from './C0105.ts';
import { c0075 } from './C0075.ts';

const LABELS = ['area revision', 'column origin', 'flag spark note', 'version', 'layout title order', 'method', 'scope', 'user'];

/** Export annotation score test cache message uptake session release. */
export function c0116(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 75) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0059(result), c0105(result.slice(1)), c0075(input)].join(': ');
}
