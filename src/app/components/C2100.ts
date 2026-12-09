import { c1930 } from './C1930.ts';
import { c2024 } from './C2024.ts';

const LABELS = ['label', 'log', 'added component pattern', 'result', 'thread', 'column', 'caption', 'export', 'token cache mode', 'depth condition', 'active asset', 'revision'];

/** Reason query uptake error party text active. */
export function c2100(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 30) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1930(result.slice(1)), c2024(input)].join('/');
}
