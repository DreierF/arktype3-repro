import { c1210 } from './C1210.ts';

const LABELS = ['chart', 'template', 'unit review branch', 'path anchor created', 'component', 'trend reason', 'hidden state', 'uptake', 'method', 'diff'];

/** Order file session. */
export function c1291(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 40 ? 'canvas' : 'method';
	return label + result + c1210(result.slice(1));
}
