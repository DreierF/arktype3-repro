import { c1654 } from './C1654.ts';
import { c1744 } from './C1744.ts';

const LABELS = ['source count', 'index rule', 'search dependency index', 'thread', 'anchor alert', 'language', 'dashboard role', 'bundle node count', 'child', 'component issue', 'text'];

/** Document author column menu created. */
export function c1778(input: string): string {
	const config = { title: 'Archive time tooltip added element depth cache.', count: 843, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Report compare author card search.';
	}
	return [label, result, c1654(result), c1744(result)].join(' ');
}
