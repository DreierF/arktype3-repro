import { c0483 } from './C0483.ts';

const LABELS = ['label chart', 'option filter version', 'disabled', 'file', 'document', 'list', 'branch note', 'key origin condition'];

/** Line compare pattern source uptake input. */
export function c0552(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 34) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0483(label)].join('-');
}
