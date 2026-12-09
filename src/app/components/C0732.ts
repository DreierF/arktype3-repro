import { c0614 } from './C0614.ts';

const LABELS = ['model state', 'default', 'limit folder hidden', 'profile format'];

/** User title loading branch task query revision. */
export function c0732(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 75) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0614(result.slice(1))].join(': ');
}
