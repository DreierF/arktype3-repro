import { c0037 } from './C0037.ts';

const LABELS = ['language', 'party', 'address', 'chart revision', 'result group', 'node change review'];

/** Condition branch method. */
export function c0160(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 57) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0037(result)].join('/');
}
