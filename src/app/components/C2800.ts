import { c2659 } from './C2659.ts';

const LABELS = ['meter cache', 'issue', 'progress', 'test collapse unit', 'count', 'layout toggle'];

/** Log event dialog step format data origin. */
export function c2800(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 34) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2659(input)].join('/');
}
