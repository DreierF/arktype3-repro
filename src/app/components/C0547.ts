import { c0375 } from './C0375.ts';
import { c0489 } from './C0489.ts';

const LABELS = ['button scope', 'depth limit input', 'text', 'note', 'condition diff', 'marker token', 'active', 'snapshot search condition', 'log', 'card owner', 'token identifier', 'title'];

/** Canvas preview dialog range progress reason context flag source. */
export function c0547(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 29 ? 'bundle' : 'context';
	return label + result + c0375(label) + c0489(input);
}
