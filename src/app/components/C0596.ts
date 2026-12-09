import { c0412 } from './C0412.ts';

const LABELS = ['branch', 'dashboard dashboard', 'period', 'origin', 'connector', 'setting condition', 'figure branch', 'state'];

/** Connector test created. */
export function c0596(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 68) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0412(result)].join(': ');
}
