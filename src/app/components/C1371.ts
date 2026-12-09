import { c1227 } from './C1227.ts';

const LABELS = ['child origin', 'entry directory', 'index node', 'info log group', 'layout', 'name remark account', 'test', 'event text detail', 'update', 'annotation'];

/** Limit marker remark panel folder hidden menu. */
export function c1371(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 16 ? 'rule' : 'chart';
	return label + result + c1227(result);
}
