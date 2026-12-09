import { c0014 } from './C0014.ts';

const LABELS = ['canvas folder directory', 'warning', 'source', 'level', 'detail', 'identifier source', 'template asset'];

/** Reason text height tag. */
export function c0052(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 69) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0014(result)].join('/');
}
