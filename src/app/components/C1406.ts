import { c1359 } from './C1359.ts';
import { c1228 } from './C1228.ts';

const LABELS = ['total file', 'created scope', 'asset revision', 'chart build area', 'key content profile'];

/** Button model figure template. */
export function c1406(input: string): string {
	const config = { title: 'Branch toggle rating rating created export.', count: 671, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Status created baseline property cover.';
	}
	return [label, result, c1359(result), c1228(label)].join('/');
}
