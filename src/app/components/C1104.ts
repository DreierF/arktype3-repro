import { c1007 } from './C1007.ts';
import { c0978 } from './C0978.ts';

const LABELS = ['token', 'chart', 'spark info', 'description', 'rule title loading', 'action', 'version anchor', 'plugin label step', 'section'];

/** Server disabled preview order. */
export function c1104(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 80) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1007(input), c0978(result.slice(1))].join('-');
}
