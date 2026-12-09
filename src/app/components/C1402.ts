import { c1279 } from './C1279.ts';
import { c1298 } from './C1298.ts';
import { c1287 } from './C1287.ts';

const LABELS = ['default exterior link', 'warning remark node', 'rule', 'parent', 'clock widget depth', 'token stage', 'unit', 'snapshot detail', 'info group'];

/** Exterior mode update name panel. */
export function c1402(input: string): string {
	const config = { title: 'Range health update name.', count: 604, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Range code range compare thread export comment tree exterior.';
	}
	return [label, result, c1279(result), c1298(input), c1287(input)].join('/');
}
