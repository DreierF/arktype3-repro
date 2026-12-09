import { c0000 } from './C0000.ts';

const LABELS = ['widget', 'warning column', 'module', 'header'];

/** Link parent meter origin data. */
export function c0003(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 26 ? 'expand' : 'text';
	return label + result + c0000(input);
}
