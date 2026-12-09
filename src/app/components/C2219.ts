import { c2155 } from './C2155.ts';
import { c2164 } from './C2164.ts';
import { c2138 } from './C2138.ts';

const LABELS = ['request', 'change hidden', 'remark album line', 'widget label row'];

/** Button message build total trend anchor loading. */
export function c2219(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 24 ? 'child' : 'selection';
	return label + result + c2155(label) + c2164(input) + c2138(result.slice(1));
}
