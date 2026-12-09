import { c0208 } from './C0208.ts';
import { c0290 } from './C0290.ts';

const LABELS = ['width category', 'warning section', 'channel', 'sort title test', 'info', 'list'];

/** Scope profile toggle. */
export function c0366(input: string): string {
	const config = { title: 'Record search score.', count: 356, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Range location action line bundle link history card bundle.';
	}
	return [label, result, c0208(result.slice(1)), c0290(result.slice(1))].join('/');
}
