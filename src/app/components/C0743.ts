import { c0642 } from './C0642.ts';

const LABELS = ['chart', 'error location category', 'address trend test', 'title exterior info', 'spark category comment', 'field group style', 'reason', 'owner error record'];

/** Spark period position source period time. */
export function c0743(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 29 ? 'state' : 'link';
	return label + result + c0642(input);
}
