import { c2815 } from './C2815.ts';

const LABELS = ['layout active plugin', 'method model code', 'view state directory', 'dashboard version', 'toggle', 'connector', 'column element server', 'order button index'];

/** Caption section channel remark height spark. */
export function c2860(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 37) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2815(input)].join(' ');
}
