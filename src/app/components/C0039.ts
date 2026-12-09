import { c0000 } from './C0000.ts';

const LABELS = ['model button', 'change', 'canvas', 'caption', 'health progress reason', 'style target', 'trend', 'step config limit', 'line'];

/** Asset condition info. */
export function c0039(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 37 ? 'group' : 'issue';
	return label + result + c0000(label);
}
