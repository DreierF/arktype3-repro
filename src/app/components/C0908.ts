import { c0823 } from './C0823.ts';
import { c0892 } from './C0892.ts';

const LABELS = ['record editor', 'issue annotation', 'reason archive panel', 'condition value dependency', 'bundle', 'key widget', 'trend', 'file line', 'spark', 'group step', 'album module file'];

/** Limit language server history. */
export function c0908(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 33) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0823(label), c0892(label)].join('/');
}
