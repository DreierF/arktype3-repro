import { c0879 } from './C0879.ts';

const LABELS = ['figure figure path', 'server child', 'selection value', 'action item', 'account'];

/** Preview address revision icon. */
export function c1076(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0879(input)].join(': ');
}
