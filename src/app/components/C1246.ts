import { c1232 } from './C1232.ts';
import { c1195 } from './C1195.ts';

const LABELS = ['period parent filter', 'connector config project', 'error file added', 'search', 'pattern', 'branch', 'info disabled', 'detail summary menu', 'history empty value', 'change icon', 'loading'];

/** Hidden caption unit diff. */
export function c1246(input: string): string {
	const config = { title: 'Figure reason name tooltip history compare review origin.', count: 297, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Import name group anchor channel duration type branch.';
	}
	return [label, result, c1232(result.slice(1)), c1195(input)].join('-');
}
