import { c0676 } from './C0676.ts';

const LABELS = ['style badge', 'child compare collapse', 'expand token', 'progress index', 'import', 'stage project unit', 'duration area tag', 'rule account hidden', 'bundle'];

/** Order source order location warning action. */
export function c0747(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 27 ? 'dialog' : 'model';
	return label + result + c0676(label);
}
