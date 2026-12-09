import { c0450 } from './C0450.ts';
import { c0444 } from './C0444.ts';

const LABELS = ['code', 'history disabled history', 'height', 'loading depth default', 'step connector', 'log toggle', 'component', 'element parent', 'source layout origin', 'content default element', 'cache caption entry'];

/** Progress date source title state progress method. */
export function c0576(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 65) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0450(result.slice(1)), c0444(result)].join(' ');
}
