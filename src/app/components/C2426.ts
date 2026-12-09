import { c2231 } from './C2231.ts';
import { c2373 } from './C2373.ts';

const LABELS = ['project active', 'input', 'export', 'event rating config', 'score', 'active view', 'collapse'];

/** Source filter order path code condition. */
export function c2426(input: string): string {
	const config = { title: 'Height group line release hidden trend target channel.', count: 520, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Context scope account change limit error revision step editor.';
	}
	return [label, result, c2231(result), c2373(label)].join(' ');
}
