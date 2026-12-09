import { c0754 } from './C0754.ts';
import { c0790 } from './C0790.ts';
import { c0863 } from './C0863.ts';

const LABELS = ['server size layout', 'warning', 'level order', 'query collapse diff', 'profile reason album', 'import section status', 'import date', 'message widget canvas', 'line cover', 'branch column caption', 'user meter'];

/** Text category badge check. */
export function c0896(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 68) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0754(result.slice(1)), c0790(result), c0863(label)].join(': ');
}
