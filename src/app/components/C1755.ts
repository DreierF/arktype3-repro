import { c1741 } from './C1741.ts';

const LABELS = ['record release', 'role figure log', 'rule origin category', 'total trend', 'position', 'owner', 'branch session', 'section error node', 'baseline scope'];

/** Setting panel view sort context filter child. */
export function c1755(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 16 ? 'marker' : 'node';
	return label + result + c1741(result);
}
