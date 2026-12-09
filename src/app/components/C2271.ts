import { c2266 } from './C2266.ts';

const LABELS = ['layout property', 'change', 'message', 'row hidden health', 'element branch', 'created'];

/** Duration thread line. */
export function c2271(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 31 ? 'thread' : 'source';
	return label + result + c2266(input);
}
