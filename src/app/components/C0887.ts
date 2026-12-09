import { c0829 } from './C0829.ts';

const LABELS = ['tooltip', 'spark period thread', 'account', 'count', 'cache issue report', 'trend', 'format', 'caption result', 'account token origin', 'trend', 'model filter link', 'list'];

/** Warning size connector test tree entry plugin score event. */
export function c0887(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 28 ? 'expand' : 'name';
	return label + result + c0829(result.slice(1));
}
