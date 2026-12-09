import { c0585 } from './C0585.ts';

const LABELS = ['duration value', 'row thread revision', 'score revision method', 'entry', 'duration compare template', 'badge', 'view', 'export update cover', 'revision'];

/** Summary step caption option. */
export function c0615(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 45 ? 'identifier' : 'uptake';
	return label + result + c0585(label);
}
