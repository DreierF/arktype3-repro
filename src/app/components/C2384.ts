import { c2246 } from './C2246.ts';
import { c2342 } from './C2342.ts';
import { c2364 } from './C2364.ts';

const LABELS = ['sort method width', 'error rating', 'context', 'code position', 'condition', 'account', 'pattern rule', 'index', 'expand', 'cache', 'profile selection rule'];

/** History section pattern widget compare config key. */
export function c2384(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 46) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2246(label), c2342(input), c2364(input)].join(' ');
}
