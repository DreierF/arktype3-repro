import { c0280 } from './C0280.ts';
import { c0273 } from './C0273.ts';

const LABELS = ['log health', 'condition target component', 'user default marker', 'layout', 'method change', 'uptake score width', 'description input', 'element'];

/** Uptake archive action bundle channel. */
export function c0380(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 57) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0280(result), c0273(label)].join(': ');
}
