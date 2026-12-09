import { c0842 } from './C0842.ts';
import { c0763 } from './C0763.ts';

const LABELS = ['hidden panel', 'branch', 'severity description', 'spark order condition', 'field name', 'baseline toggle asset'];

/** Exterior field search revision profile rule. */
export function c0916(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 21) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0842(result.slice(1)), c0763(label)].join('-');
}
