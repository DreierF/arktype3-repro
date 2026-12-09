import { c0627 } from './C0627.ts';

const LABELS = ['identifier', 'comment style', 'group report', 'percent column change', 'task tooltip path', 'action', 'check', 'count identifier'];

/** Meter card owner. */
export function c0795(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 41 ? 'link' : 'remark';
	return label + result + c0627(result);
}
