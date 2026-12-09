import { c2491 } from './C2491.ts';

const LABELS = ['button empty stage', 'marker', 'value filter entry', 'widget', 'component health report', 'history node limit', 'rule error column', 'preview', 'filter child', 'record test', 'figure'];

/** Added update progress version owner tag module report. */
export function c2635(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 29 ? 'name' : 'preview';
	return label + result + c2491(result.slice(1));
}
