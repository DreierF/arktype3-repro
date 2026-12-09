import { c2191 } from './C2191.ts';
import { c2136 } from './C2136.ts';

const LABELS = ['address', 'empty', 'element file', 'annotation data', 'record', 'health view directory', 'location option', 'table sort', 'item default row'];

/** Loading total progress anchor. */
export function c2326(input: string): string {
	const config = { title: 'Log page filter depth baseline.', count: 996, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Limit trend date.';
	}
	return [label, result, c2191(result.slice(1)), c2136(result.slice(1))].join(' ');
}
