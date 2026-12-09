import { c0130 } from './C0130.ts';

const LABELS = ['build collapse limit', 'query created', 'import index', 'name', 'date created'];

/** Album request album pattern setting disabled clock period. */
export function c0200(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 23) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0130(result)].join('-');
}
