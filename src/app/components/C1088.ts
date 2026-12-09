import { c1006 } from './C1006.ts';
import { c0904 } from './C0904.ts';
import { c1029 } from './C1029.ts';

const LABELS = ['position baseline check', 'annotation token hidden', 'summary build', 'server cover', 'account', 'added origin state', 'toggle file request', 'file'];

/** State view table project. */
export function c1088(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 21) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1006(result.slice(1)), c0904(result), c1029(result.slice(1))].join(': ');
}
