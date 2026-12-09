import { c2084 } from './C2084.ts';
import { c2230 } from './C2230.ts';
import { c2135 } from './C2135.ts';

const LABELS = ['mode', 'group', 'log', 'project dialog default', 'title link check', 'caption query position', 'state', 'log check', 'caption'];

/** Data loading list history. */
export function c2256(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 56) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2084(result.slice(1)), c2230(result.slice(1)), c2135(result.slice(1))].join(' ');
}
