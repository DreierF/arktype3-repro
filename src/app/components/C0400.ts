import { c0208 } from './C0208.ts';
import { c0314 } from './C0314.ts';

const LABELS = ['figure', 'author unit', 'revision cover review', 'history data'];

/** Action snapshot state. */
export function c0400(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 40) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0208(label), c0314(result.slice(1))].join(' ');
}
