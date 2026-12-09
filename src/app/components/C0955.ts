import { c0918 } from './C0918.ts';

const LABELS = ['file menu request', 'score collapse', 'option plugin loading', 'annotation', 'task', 'compare branch', 'event server', 'identifier task', 'check source unit'];

/** Element content duration filter range note condition. */
export function c0955(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 13 ? 'meter' : 'dashboard';
	return label + result + c0918(result);
}
