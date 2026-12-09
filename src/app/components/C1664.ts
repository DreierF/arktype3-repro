import { c1493 } from './C1493.ts';
import { c1527 } from './C1527.ts';
import { c1623 } from './C1623.ts';

const LABELS = ['folder directory node', 'property', 'remark input', 'selection path flag', 'error', 'code report user', 'test', 'header owner', 'sort', 'check state value', 'cover check file'];

/** Item album document. */
export function c1664(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 33) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1493(result.slice(1)), c1527(result.slice(1)), c1623(label)].join(' ');
}
