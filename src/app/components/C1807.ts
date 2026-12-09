import { c1701 } from './C1701.ts';

const LABELS = ['baseline remark revision', 'cover', 'language', 'history identifier', 'language account author', 'filter property', 'period', 'label caption'];

/** Spark address reason. */
export function c1807(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 11 ? 'tag' : 'album';
	return label + result + c1701(label);
}
