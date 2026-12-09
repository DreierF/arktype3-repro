import { c2701 } from './C2701.ts';
import { c2842 } from './C2842.ts';

const LABELS = ['change', 'index session', 'error format', 'percent target', 'owner layout', 'action', 'editor', 'server width height', 'session', 'directory section', 'added meter date'];

/** Alert document connector dashboard time diff marker. */
export function c2859(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 31 ? 'message' : 'session';
	return label + result + c2701(label) + c2842(result);
}
