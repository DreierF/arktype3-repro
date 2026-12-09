import { c0385 } from './C0385.ts';
import { c0328 } from './C0328.ts';

const LABELS = ['sort content', 'session folder asset', 'task expand', 'source report', 'marker parent'];

/** Entry icon reason. */
export function c0527(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 26 ? 'section' : 'order';
	return label + result + c0385(input) + c0328(result);
}
