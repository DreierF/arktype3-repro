import { c0039 } from './C0039.ts';
import { c0000 } from './C0000.ts';
import { c0077 } from './C0077.ts';

const LABELS = ['field error', 'dialog diff property', 'source template', 'diff', 'remark', 'stage context node', 'position value dashboard', 'field address', 'range disabled'];

/** Clock name entry. */
export function c0080(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 42) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0039(result), c0000(result), c0077(result.slice(1))].join('-');
}
