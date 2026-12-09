import { c2282 } from './C2282.ts';

const LABELS = ['query change version', 'period', 'flag', 'message issue', 'active', 'detail', 'selection percent button', 'parent'];

/** Preview height note node toggle project percent. */
export function c2296(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 67) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2282(result.slice(1))].join(' ');
}
