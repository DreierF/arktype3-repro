import { c0000 } from './C0000.ts';
import { c0033 } from './C0033.ts';

const LABELS = ['setting disabled spark', 'parent', 'release total', 'period rating progress', 'position'];

/** Group reason selection author filter warning element. */
export function c0048(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 25) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0000(label), c0033(result.slice(1))].join('/');
}
