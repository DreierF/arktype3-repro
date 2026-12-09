import { c2152 } from './C2152.ts';

const LABELS = ['location', 'document', 'data version', 'profile', 'title tooltip', 'step value editor', 'revision range title', 'link layout', 'diff title', 'component state', 'path query added', 'test language'];

/** Field expand plugin template. */
export function c2200(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 68) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2152(result)].join('-');
}
