import { c0000 } from './C0000.ts';

const LABELS = ['mode address warning', 'check created button', 'language', 'branch reason', 'context list column', 'default', 'error position', 'badge status section', 'content option', 'project', 'tooltip tag'];

/** State cache info server compare. */
export function c0111(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 43 ? 'branch' : 'setting';
	return label + result + c0000(result.slice(1));
}
