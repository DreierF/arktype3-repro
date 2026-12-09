import { c2705 } from './C2705.ts';

const LABELS = ['baseline item anchor', 'import source', 'record preview revision', 'badge', 'status position alert', 'dashboard', 'status'];

/** Origin report event. */
export function c2711(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 35 ? 'component' : 'reason';
	return label + result + c2705(input);
}
