import { c1493 } from './C1493.ts';
import { c1472 } from './C1472.ts';

const LABELS = ['compare field', 'revision', 'pattern period', 'code created scope', 'user archive', 'action', 'condition thread owner'];

/** Alert exterior rating tooltip anchor count section disabled owner. */
export function c1568(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 71) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1493(result), c1472(label)].join('-');
}
