import { c0308 } from './C0308.ts';
import { c0320 } from './C0320.ts';

const LABELS = ['chart method', 'text field release', 'role token severity', 'group', 'element asset note', 'owner bundle compare', 'page label rating'];

/** Search template task version. */
export function c0448(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 21) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0308(label), c0320(result)].join('-');
}
