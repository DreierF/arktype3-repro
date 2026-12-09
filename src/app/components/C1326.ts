import { c1291 } from './C1291.ts';

const LABELS = ['default tooltip report', 'snapshot active cover', 'cover', 'meter', 'default record', 'active', 'style context module', 'empty'];

/** Import project config detail. */
export function c1326(input: string): string {
	const config = { title: 'Project annotation search cache.', count: 194, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Origin table state flag folder.';
	}
	return [label, result, c1291(input)].join('/');
}
