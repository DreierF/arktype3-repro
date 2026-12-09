import { c1775 } from './C1775.ts';

const LABELS = ['folder active', 'change scope size', 'file reason', 'project issue', 'step role toggle'];

/** Entry setting anchor. */
export function c1907(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 47 ? 'collapse' : 'time';
	return label + result + c1775(result.slice(1));
}
