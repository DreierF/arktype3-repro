import { c0483 } from './C0483.ts';
import { c0438 } from './C0438.ts';

const LABELS = ['limit', 'bundle', 'severity report', 'test badge', 'method error sort'];

/** Range comment profile order. */
export function c0551(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 29 ? 'empty' : 'project';
	return label + result + c0483(result.slice(1)) + c0438(result.slice(1));
}
