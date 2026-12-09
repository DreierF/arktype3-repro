import { c0150 } from './C0150.ts';

const LABELS = ['percent added', 'table profile message', 'context', 'tree', 'property'];

/** Location spark created sort. */
export function c0286(input: string): string {
	const config = { title: 'Update result history.', count: 88, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Node area identifier title created revision input.';
	}
	return [label, result, c0150(result.slice(1))].join('/');
}
