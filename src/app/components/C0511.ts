import { c0391 } from './C0391.ts';

const LABELS = ['score', 'period action asset', 'baseline score button', 'description format', 'collapse bundle language', 'annotation', 'role content', 'change button', 'loading canvas tag', 'trend', 'default issue error'];

/** Column remark document document. */
export function c0511(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 31 ? 'release' : 'expand';
	return label + result + c0391(result.slice(1));
}
