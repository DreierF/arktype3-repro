import { c2688 } from './C2688.ts';
import { c2660 } from './C2660.ts';

const LABELS = ['uptake status', 'cache event reason', 'element', 'range', 'link entry party'];

/** Disabled limit preview. */
export function c2744(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 57) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2688(result), c2660(label)].join(' ');
}
