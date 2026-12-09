import { c2783 } from './C2783.ts';

const LABELS = ['anchor order', 'state', 'remark profile file', 'task', 'percent score dialog', 'canvas label task'];

/** Search severity state compare preview text. */
export function c2847(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 45 ? 'origin' : 'result';
	return label + result + c2783(label);
}
