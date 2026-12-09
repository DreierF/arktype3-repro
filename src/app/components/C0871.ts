import { c0800 } from './C0800.ts';

const LABELS = ['unit order', 'archive collapse', 'field', 'test', 'node change section', 'date address release', 'mode project', 'meter caption', 'field', 'limit template', 'request diff section', 'data'];

/** Snapshot annotation order cover. */
export function c0871(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 42 ? 'value' : 'caption';
	return label + result + c0800(result.slice(1));
}
