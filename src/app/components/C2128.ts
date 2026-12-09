import { c1930 } from './C1930.ts';

const LABELS = ['channel', 'style', 'uptake template', 'table category', 'action', 'issue view', 'archive note tooltip', 'pattern progress depth', 'element', 'unit parent reason', 'layout severity column'];

/** Review document flag panel area trend model anchor tooltip. */
export function c2128(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 76) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1930(result)].join('/');
}
