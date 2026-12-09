import { c1425 } from './C1425.ts';

const LABELS = ['comment', 'index editor value', 'author dashboard compare', 'stage language dependency', 'list limit message', 'progress', 'height baseline figure', 'update marker canvas', 'condition button percent', 'thread loading default', 'card rule', 'user export sort'];

/** Target condition branch warning tooltip issue profile account. */
export function c1447(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 18 ? 'label' : 'parent';
	return label + result + c1425(result);
}
