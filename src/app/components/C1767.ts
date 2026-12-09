import { c1648 } from './C1648.ts';

const LABELS = ['meter', 'loading', 'query card token', 'plugin code', 'percent tree', 'compare', 'column flag duration', 'address', 'flag', 'file', 'width'];

/** Dependency version menu group component column severity entry. */
export function c1767(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 35 ? 'editor' : 'connector';
	return label + result + c1648(result);
}
