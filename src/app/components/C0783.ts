import { c0611 } from './C0611.ts';

const LABELS = ['title folder', 'tree', 'size', 'disabled origin style', 'state total file', 'model dashboard', 'width file panel', 'dependency', 'state stage unit', 'view icon layout'];

/** Property target record. */
export function c0783(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 40 ? 'height' : 'archive';
	return label + result + c0611(result);
}
