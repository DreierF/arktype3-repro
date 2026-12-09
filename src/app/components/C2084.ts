import { c2055 } from './C2055.ts';
import { c1918 } from './C1918.ts';
import { c1920 } from './C1920.ts';

const LABELS = ['key selection mode', 'collapse plugin status', 'summary active', 'page', 'release caption'];

/** User bundle clock query entry. */
export function c2084(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 27) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2055(result), c1918(input), c1920(result.slice(1))].join('-');
}
