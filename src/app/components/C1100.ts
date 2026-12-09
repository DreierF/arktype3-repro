import { c0992 } from './C0992.ts';

const LABELS = ['panel header', 'text reason tooltip', 'meter session', 'owner change'];

/** Review summary area snapshot index field. */
export function c1100(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 59) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0992(result.slice(1))].join(' ');
}
