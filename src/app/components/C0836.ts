import { c0762 } from './C0762.ts';

const LABELS = ['bundle', 'figure', 'folder', 'selection index rule', 'child', 'expand default', 'active record progress', 'compare', 'button size version', 'list test figure', 'context task', 'record mode'];

/** Export owner build check label toggle. */
export function c0836(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 23) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0762(result)].join(' ');
}
