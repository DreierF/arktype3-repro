import { c1827 } from './C1827.ts';
import { c1697 } from './C1697.ts';
import { c1844 } from './C1844.ts';

const LABELS = ['duration', 'compare', 'loading marker context', 'detail account'];

/** Progress key chart info export warning element. */
export function c1864(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 78) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1827(label), c1697(label), c1844(result.slice(1))].join(' ');
}
