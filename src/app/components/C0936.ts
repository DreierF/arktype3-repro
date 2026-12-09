import { c0752 } from './C0752.ts';
import { c0893 } from './C0893.ts';
import { c0856 } from './C0856.ts';

const LABELS = ['session option', 'title', 'figure', 'address', 'sort duration', 'dialog section line', 'loading user session', 'health', 'status width'];

/** Collapse field update. */
export function c0936(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 69) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0752(input), c0893(label), c0856(result.slice(1))].join('/');
}
