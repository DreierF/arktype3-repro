import { c1559 } from './C1559.ts';
import { c1522 } from './C1522.ts';
import { c1578 } from './C1578.ts';

const LABELS = ['error', 'format', 'remark dashboard chart', 'check'];

/** Plugin check marker width button folder header collapse view. */
export function c1624(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 68) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1559(input), c1522(result.slice(1)), c1578(label)].join('/');
}
