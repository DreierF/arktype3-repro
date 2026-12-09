import { c1114 } from './C1114.ts';
import { c1052 } from './C1052.ts';
import { c0946 } from './C0946.ts';

const LABELS = ['code selection position', 'author table config', 'field limit', 'request', 'view', 'detail node', 'profile session'];

/** Filter button version trend record. */
export function c1122(input: string): string {
	const config = { title: 'Export position build.', count: 686, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Project line profile log plugin search record.';
	}
	return [label, result, c1114(result), c1052(result.slice(1)), c0946(result.slice(1))].join(' ');
}
