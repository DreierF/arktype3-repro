import { c0059 } from './C0059.ts';
import { c0187 } from './C0187.ts';
import { c0112 } from './C0112.ts';

const LABELS = ['revision position template', 'figure export', 'target', 'header thread', 'origin', 'editor context', 'icon build table', 'title'];

/** Anchor type baseline area account value tree role. */
export function c0208(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 40) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0059(result), c0187(result.slice(1)), c0112(input)].join(' ');
}
