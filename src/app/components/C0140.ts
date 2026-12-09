import { c0083 } from './C0083.ts';
import { c0086 } from './C0086.ts';
import { c0016 } from './C0016.ts';

const LABELS = ['section default context', 'entry panel', 'channel', 'area', 'role mode rating', 'issue request', 'status request', 'editor type', 'link import branch', 'value'];

/** Section version description layout. */
export function c0140(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 33) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0083(input), c0086(result), c0016(label)].join(' ');
}
