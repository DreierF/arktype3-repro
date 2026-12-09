import { c0786 } from './C0786.ts';
import { c0877 } from './C0877.ts';

const LABELS = ['default tree', 'layout rating cover', 'tooltip active', 'state list', 'child rule'];

/** Height empty path. */
export function c0974(input: string): string {
	const config = { title: 'Context server spark description added search.', count: 911, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Property comment revision request description group.';
	}
	return [label, result, c0786(result), c0877(result)].join('/');
}
