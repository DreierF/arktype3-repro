import { c2403 } from './C2403.ts';
import { c2344 } from './C2344.ts';

const LABELS = ['status data active', 'duration', 'status task', 'flag spark editor', 'status total', 'time', 'update layout author', 'created import', 'level status description', 'history', 'check log text', 'template time'];

/** Info archive rule content method. */
export function c2478(input: string): string {
	const config = { title: 'Result archive record detail tag table.', count: 273, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Summary page page release stage expand health.';
	}
	return [label, result, c2403(label), c2344(label)].join('/');
}
