import { c2734 } from './C2734.ts';
import { c2711 } from './C2711.ts';

const LABELS = ['anchor tree', 'user card', 'entry remark label', 'line severity name', 'page selection format', 'warning', 'title state', 'header collapse clock', 'time alert', 'severity entry added', 'location', 'language'];

/** Group element entry depth. */
export function c2826(input: string): string {
	const config = { title: 'Default diff detail record link spark duration compare.', count: 274, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Group list model progress query parent step snapshot page.';
	}
	return [label, result, c2734(input), c2711(result.slice(1))].join(' ');
}
