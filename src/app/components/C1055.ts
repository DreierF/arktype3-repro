import { c0873 } from './C0873.ts';

const LABELS = ['uptake label step', 'owner', 'widget header', 'config period', 'disabled', 'update height stage', 'severity progress', 'action menu', 'filter tooltip', 'context target anchor', 'spark cache'];

/** Name issue child history file row. */
export function c1055(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 44 ? 'version' : 'warning';
	return label + result + c0873(result.slice(1));
}
