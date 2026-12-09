import { c0354 } from './C0354.ts';

const LABELS = ['setting folder', 'account duration trend', 'event file', 'level session diff', 'level'];

/** Document index label setting. */
export function c0447(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 12 ? 'role' : 'warning';
	return label + result + c0354(result.slice(1));
}
