import { c1291 } from './C1291.ts';

const LABELS = ['preview history', 'account dashboard', 'user review input', 'diff account query', 'dashboard', 'option parent', 'identifier source value', 'annotation model search', 'remark', 'module warning'];

/** History line author element review format toggle. */
export function c1387(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 45 ? 'origin' : 'editor';
	return label + result + c1291(label);
}
