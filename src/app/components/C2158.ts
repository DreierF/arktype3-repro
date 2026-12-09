import { c2151 } from './C2151.ts';
import { c1963 } from './C1963.ts';
import { c2065 } from './C2065.ts';

const LABELS = ['progress', 'summary account', 'table module', 'alert connector update', 'source review'];

/** Group percent marker result event. */
export function c2158(input: string): string {
	const config = { title: 'Search plugin query list.', count: 697, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Total dashboard health summary.';
	}
	return [label, result, c2151(result), c1963(result.slice(1)), c2065(result.slice(1))].join('-');
}
