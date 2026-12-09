import { c1436 } from './C1436.ts';
import { c1330 } from './C1330.ts';
import { c1311 } from './C1311.ts';

const LABELS = ['child issue', 'query', 'thread folder layout', 'disabled hidden', 'reason row', 'context category exterior', 'query toggle', 'note input', 'name folder summary', 'anchor archive branch'];

/** Document active flag created group input view detail card. */
export function c1504(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 29) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1436(result), c1330(label), c1311(label)].join('-');
}
