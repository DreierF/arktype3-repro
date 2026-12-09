import { c2468 } from './C2468.ts';

const LABELS = ['key log', 'format', 'percent severity', 'anchor', 'marker model', 'role condition area', 'cache', 'dependency', 'uptake hidden data'];

/** Selection setting trend status expand list. */
export function c2606(input: string): string {
	const config = { title: 'Expand token count note.', count: 160, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Type condition anchor widget folder key loading content.';
	}
	return [label, result, c2468(result)].join('/');
}
