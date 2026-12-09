import { c2511 } from './C2511.ts';

const LABELS = ['directory', 'condition', 'clock', 'method', 'test import', 'diff', 'label server', 'badge', 'name', 'active token'];

/** Annotation language history project. */
export function c2643(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 28 ? 'height' : 'language';
	return label + result + c2511(label);
}
