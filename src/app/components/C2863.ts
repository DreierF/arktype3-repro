import { c2681 } from './C2681.ts';
import { c2666 } from './C2666.ts';

const LABELS = ['figure tag error', 'widget log task', 'order comment', 'child clock reason', 'exterior album', 'folder branch', 'condition', 'profile', 'setting figure line', 'text parent created'];

/** Session figure tree task field item. */
export function c2863(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 15 ? 'server' : 'key';
	return label + result + c2681(result.slice(1)) + c2666(label);
}
