import { c0447 } from './C0447.ts';
import { c0370 } from './C0370.ts';

const LABELS = ['count note uptake', 'action category anchor', 'canvas revision', 'trend total', 'header code caption', 'rule album', 'history', 'diff', 'date style warning', 'chart layout'];

/** Sort plugin warning version. */
export function c0503(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 28 ? 'card' : 'marker';
	return label + result + c0447(input) + c0370(label);
}
