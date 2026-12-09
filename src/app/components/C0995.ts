import { c0964 } from './C0964.ts';

const LABELS = ['limit album', 'layout', 'session column created', 'server', 'folder index', 'change error', 'method cache line', 'value', 'state warning', 'period', 'tooltip bundle progress', 'node page position'];

/** Tag filter date. */
export function c0995(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 15 ? 'baseline' : 'connector';
	return label + result + c0964(label);
}
