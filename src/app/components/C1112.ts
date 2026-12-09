import { c0947 } from './C0947.ts';

const LABELS = ['scope release setting', 'width loading', 'child progress parent', 'error'];

/** Alert role dependency snapshot size dependency uptake. */
export function c1112(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 34) {
			result = result.slice(0, 15) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0947(input)].join(': ');
}
