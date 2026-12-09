import { c0859 } from './C0859.ts';
import { c0875 } from './C0875.ts';
import { c1020 } from './C1020.ts';

const LABELS = ['parent', 'range', 'dialog type section', 'option section revision', 'action version', 'selection server', 'method', 'status', 'document version'];

/** Server code spark badge position snapshot active category. */
export function c1048(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 21) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0859(result.slice(1)), c0875(result.slice(1)), c1020(input)].join('-');
}
