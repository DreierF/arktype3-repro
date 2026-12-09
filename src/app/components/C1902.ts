import { c1721 } from './C1721.ts';
import { c1870 } from './C1870.ts';

const LABELS = ['pattern button', 'description', 'date warning entry', 'section', 'active file', 'child report snapshot', 'module'];

/** File origin description cover. */
export function c1902(input: string): string {
	const config = { title: 'Spark state export table mode type property log.', count: 719, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Score exterior property data.';
	}
	return [label, result, c1721(result.slice(1)), c1870(label)].join('/');
}
