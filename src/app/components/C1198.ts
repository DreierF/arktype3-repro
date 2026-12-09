import { c1063 } from './C1063.ts';
import { c1195 } from './C1195.ts';

const LABELS = ['connector chart', 'toggle canvas marker', 'profile', 'selection', 'key', 'diff', 'review token', 'project rule canvas', 'test'];

/** Line created bundle default setting result action. */
export function c1198(input: string): string {
	const config = { title: 'Hidden export export.', count: 140, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Period update path clock request filter.';
	}
	return [label, result, c1063(input), c1195(label)].join('/');
}
