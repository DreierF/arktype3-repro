import { c0074 } from './C0074.ts';

const LABELS = ['link index location', 'text', 'active change result', 'error folder trend', 'warning template', 'file'];

/** Panel project export value condition profile. */
export function c0268(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 37) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0074(label)].join('-');
}
