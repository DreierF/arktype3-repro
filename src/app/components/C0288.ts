import { c0247 } from './C0247.ts';
import { c0187 } from './C0187.ts';
import { c0163 } from './C0163.ts';

const LABELS = ['toggle connector', 'anchor diff', 'code condition rating', 'duration task owner', 'tooltip hidden'];

/** Baseline dialog canvas asset server plugin. */
export function c0288(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 41) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0247(result), c0187(result.slice(1)), c0163(input)].join(' ');
}
