import { c0271 } from './C0271.ts';

const LABELS = ['file', 'column task', 'message template', 'period build'];

/** Test marker location. */
export function c0371(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 29 ? 'method' : 'setting';
	return label + result + c0271(result);
}
