import { c2752 } from './C2752.ts';
import { c2626 } from './C2626.ts';

const LABELS = ['icon range', 'toggle request', 'page', 'comment', 'baseline card', 'widget table'];

/** Format flag list editor active caption directory. */
export function c2780(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 30) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2752(label), c2626(result.slice(1))].join('-');
}
