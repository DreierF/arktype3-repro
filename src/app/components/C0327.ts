import { c0164 } from './C0164.ts';
import { c0229 } from './C0229.ts';

const LABELS = ['report list cache', 'loading style', 'snapshot reason percent', 'panel version', 'message', 'expand revision'];

/** Task query hidden. */
export function c0327(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 43 ? 'summary' : 'setting';
	return label + result + c0164(result) + c0229(result);
}
