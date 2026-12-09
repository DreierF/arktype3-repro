import { c2729 } from './C2729.ts';
import { c2708 } from './C2708.ts';

const LABELS = ['cache child badge', 'label', 'cover width', 'category line', 'bundle', 'party'];

/** Identifier style data log option task table group page. */
export function c2840(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 23) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2729(result), c2708(label)].join('-');
}
