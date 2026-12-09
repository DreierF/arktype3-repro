import { c1705 } from './C1705.ts';
import { c1838 } from './C1838.ts';
import { c1750 } from './C1750.ts';

const LABELS = ['server', 'widget group', 'setting header', 'compare summary', 'trend limit', 'link error', 'exterior total item'];

/** Element list position alert format. */
export function c1844(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 75) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1705(label), c1838(result.slice(1)), c1750(result.slice(1))].join(': ');
}
