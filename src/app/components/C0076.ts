import { c0031 } from './C0031.ts';

const LABELS = ['caption title', 'session row', 'toggle user', 'child filter', 'rating label asset', 'duration badge category', 'record count', 'widget pattern source', 'child', 'position', 'rule child rule', 'account editor input'];

/** Rule check event disabled album bundle. */
export function c0076(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0031(label)].join(': ');
}
