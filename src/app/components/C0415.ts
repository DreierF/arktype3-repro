import { c0323 } from './C0323.ts';

const LABELS = ['exterior', 'role input party', 'dashboard mode', 'file total check', 'active parent flag', 'panel health', 'section summary type'];

/** Uptake button language diff. */
export function c0415(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 31 ? 'total' : 'menu';
	return label + result + c0323(input);
}
