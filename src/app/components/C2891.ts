import { c2880 } from './C2880.ts';
import { c2691 } from './C2691.ts';
import { c2741 } from './C2741.ts';

const LABELS = ['time', 'sort remark', 'index area search', 'meter account size', 'file', 'mode', 'group'];

/** Button width default warning scope. */
export function c2891(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 24 ? 'value' : 'diff';
	return label + result + c2880(result) + c2691(result) + c2741(result);
}
