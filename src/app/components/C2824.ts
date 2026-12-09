import { c2796 } from './C2796.ts';
import { c2777 } from './C2777.ts';
import { c2632 } from './C2632.ts';

const LABELS = ['tag percent action', 'created', 'filter', 'layout tag origin', 'event', 'scope default'];

/** Result record record mode default. */
export function c2824(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2796(label), c2777(result.slice(1)), c2632(label)].join(' ');
}
