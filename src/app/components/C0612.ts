import { c0558 } from './C0558.ts';
import { c0550 } from './C0550.ts';

const LABELS = ['export', 'collapse token', 'height meter', 'origin', 'address branch', 'empty plugin scope', 'format component percent', 'row status', 'field', 'line check loading', 'record', 'range album'];

/** Collapse account export event info. */
export function c0612(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 32) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0558(input), c0550(result)].join('-');
}
