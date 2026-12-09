import { c1767 } from './C1767.ts';
import { c1707 } from './C1707.ts';
import { c1829 } from './C1829.ts';

const LABELS = ['status option', 'spark log dashboard', 'card default scope', 'action note trend', 'import', 'list', 'import child', 'code', 'chart'];

/** Percent location message. */
export function c1842(input: string): string {
	const config = { title: 'Section default path change.', count: 74, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Detail version cover table.';
	}
	return [label, result, c1767(input), c1707(result.slice(1)), c1829(input)].join('/');
}
