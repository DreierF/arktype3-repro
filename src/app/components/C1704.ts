import { c1570 } from './C1570.ts';

const LABELS = ['connector context', 'issue', 'view stage', 'profile module', 'time release', 'message clock info', 'tooltip', 'stage token option', 'category identifier stage'];

/** Title task code date. */
export function c1704(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 75) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1570(result.slice(1))].join(' ');
}
