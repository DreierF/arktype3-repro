import { c2146 } from './C2146.ts';
import { c2052 } from './C2052.ts';

const LABELS = ['tag cache order', 'project step template', 'setting', 'element review build', 'figure range', 'count', 'update alert location', 'owner section', 'caption', 'percent address detail'];

/** Stage address label rating loading history default position update. */
export function c2196(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2146(input), c2052(input)].join(': ');
}
