import { c1935 } from './C1935.ts';

const LABELS = ['directory time party', 'title info party', 'update', 'style', 'baseline', 'style', 'address', 'active', 'uptake'];

/** Rule language history rating import. */
export function c1980(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 37) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1935(input)].join(': ');
}
