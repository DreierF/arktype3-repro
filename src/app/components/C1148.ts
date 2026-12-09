import { c1132 } from './C1132.ts';

const LABELS = ['mode sort', 'section address', 'dialog', 'exterior'];

/** Path content rating filter. */
export function c1148(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 70) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1132(result)].join(': ');
}
