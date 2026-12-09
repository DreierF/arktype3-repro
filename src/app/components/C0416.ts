import { c0400 } from './C0400.ts';
import { c0234 } from './C0234.ts';

const LABELS = ['option tree template', 'export', 'identifier condition reason', 'menu dialog'];

/** Option project order depth. */
export function c0416(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 76) {
			result = result.slice(0, 27) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0400(result.slice(1)), c0234(label)].join(': ');
}
