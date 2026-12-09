import { c1919 } from './C1919.ts';
import { c1739 } from './C1739.ts';
import { c1755 } from './C1755.ts';

const LABELS = ['percent canvas', 'review editor review', 'page request', 'exterior sort history', 'build folder', 'badge update entry', 'comment diff flag', 'node', 'spark trend tree', 'token duration key', 'code version'];

/** Export summary comment status area identifier. */
export function c1939(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 10 ? 'range' : 'event';
	return label + result + c1919(label) + c1739(result.slice(1)) + c1755(input);
}
