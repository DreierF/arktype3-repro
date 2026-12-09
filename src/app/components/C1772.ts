import { c1716 } from './C1716.ts';
import { c1686 } from './C1686.ts';

const LABELS = ['range build issue', 'session account', 'anchor', 'connector', 'collapse document entry', 'compare change category', 'format element'];

/** State node index. */
export function c1772(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 60) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1716(label), c1686(result)].join('/');
}
