import { c0617 } from './C0617.ts';
import { c0655 } from './C0655.ts';

const LABELS = ['layout group pattern', 'default author', 'request', 'label branch'];

/** Menu editor status description figure condition summary issue test. */
export function c0788(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0617(result.slice(1)), c0655(label)].join(' ');
}
