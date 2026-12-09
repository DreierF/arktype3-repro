import { c2303 } from './C2303.ts';

const LABELS = ['condition', 'rating setting', 'uptake loading', 'property', 'event rule', 'style cache', 'health', 'selection action figure'];

/** Header severity detail. */
export function c2492(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 70) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2303(result.slice(1))].join('/');
}
