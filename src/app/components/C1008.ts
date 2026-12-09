import { c0812 } from './C0812.ts';
import { c0918 } from './C0918.ts';

const LABELS = ['branch name category', 'limit history', 'comment tooltip trend', 'mode', 'chart model', 'item tooltip', 'method annotation source', 'depth tree', 'preview cover', 'disabled'];

/** Height title revision branch panel. */
export function c1008(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 57) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0812(result.slice(1)), c0918(input)].join(': ');
}
