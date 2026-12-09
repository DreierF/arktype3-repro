import { c0930 } from './C0930.ts';
import { c1007 } from './C1007.ts';
import { c0909 } from './C0909.ts';

const LABELS = ['user list', 'asset', 'name widget server', 'type position chart', 'date'];

/** Card group role import asset. */
export function c1020(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 40) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0930(input), c1007(result.slice(1)), c0909(label)].join('-');
}
