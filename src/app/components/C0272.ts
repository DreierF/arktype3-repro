import { c0124 } from './C0124.ts';
import { c0100 } from './C0100.ts';

const LABELS = ['trend title context', 'snapshot option', 'flag editor', 'parent', 'section card', 'query build', 'icon bundle tree'];

/** Tag width spark. */
export function c0272(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 56) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0124(input), c0100(result)].join('/');
}
