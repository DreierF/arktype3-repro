import { c2140 } from './C2140.ts';

const LABELS = ['date baseline selection', 'icon limit', 'hidden', 'index'];

/** Code profile content description line default project. */
export function c2184(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 63) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2140(result.slice(1))].join('-');
}
