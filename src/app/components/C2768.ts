import { c2699 } from './C2699.ts';

const LABELS = ['order', 'title task', 'party', 'unit', 'time condition', 'collapse', 'category dashboard'];

/** Property sort anchor key search. */
export function c2768(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 47) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2699(label)].join('-');
}
