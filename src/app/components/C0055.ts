import { c0000 } from './C0000.ts';

const LABELS = ['warning', 'duration action', 'text event figure', 'asset title diff', 'baseline mode', 'flag tooltip duration', 'text release', 'session', 'title thread'];

/** Width description height. */
export function c0055(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 45 ? 'file' : 'filter';
	return label + result + c0000(result.slice(1));
}
