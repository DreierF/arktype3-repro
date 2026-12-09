import { c0766 } from './C0766.ts';

const LABELS = ['depth width node', 'directory module layout', 'summary', 'depth tooltip branch', 'annotation directory', 'dialog source', 'snapshot created', 'note review'];

/** Change report child step update branch marker. */
export function c0903(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 10 ? 'label' : 'party';
	return label + result + c0766(label);
}
