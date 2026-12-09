import { c1938 } from './C1938.ts';

const LABELS = ['score check field', 'input', 'owner source', 'anchor', 'option editor info'];

/** Issue method issue setting spark chart cover. */
export function c2040(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 57) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1938(input)].join(': ');
}
