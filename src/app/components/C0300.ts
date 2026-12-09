import { c0127 } from './C0127.ts';
import { c0172 } from './C0172.ts';
import { c0131 } from './C0131.ts';

const LABELS = ['model review log', 'mode', 'input history', 'toggle session', 'added export', 'issue', 'warning warning rule'];

/** List data created origin scope rating clock link anchor. */
export function c0300(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 65) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0127(label), c0172(result), c0131(label)].join(': ');
}
