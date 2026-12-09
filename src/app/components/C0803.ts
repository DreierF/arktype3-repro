import { c0763 } from './C0763.ts';
import { c0640 } from './C0640.ts';
import { c0791 } from './C0791.ts';

const LABELS = ['target name section', 'change context template', 'level', 'warning item chart', 'created section card', 'meter limit content'];

/** Duration expand compare plugin. */
export function c0803(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 47 ? 'compare' : 'source';
	return label + result + c0763(label) + c0640(input) + c0791(result.slice(1));
}
