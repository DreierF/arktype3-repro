import { c1535 } from './C1535.ts';
import { c1601 } from './C1601.ts';

const LABELS = ['config', 'thread entry', 'remark', 'depth cache', 'baseline config task', 'channel', 'date', 'cache', 'order alert'];

/** Condition count compare property loading expand. */
export function c1687(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 44 ? 'expand' : 'author';
	return label + result + c1535(label) + c1601(label);
}
