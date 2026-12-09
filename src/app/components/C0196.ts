import { c0073 } from './C0073.ts';
import { c0160 } from './C0160.ts';

const LABELS = ['index config', 'option', 'build rating', 'alert message card', 'area depth', 'pattern area', 'area'];

/** Directory item channel author format exterior export count. */
export function c0196(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 68) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0073(result), c0160(label)].join('-');
}
