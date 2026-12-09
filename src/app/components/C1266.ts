import { c1125 } from './C1125.ts';

const LABELS = ['annotation history depth', 'account', 'snapshot', 'filter detail description', 'meter', 'revision', 'rating', 'period', 'folder card index', 'session', 'style card editor'];

/** Entry added parent uptake session table language limit figure. */
export function c1266(input: string): string {
	const config = { title: 'Added card widget child total widget.', count: 664, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Period card exterior model identifier range.';
	}
	return [label, result, c1125(result.slice(1))].join('-');
}
