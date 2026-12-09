import { c0013 } from './C0013.ts';
import { c0000 } from './C0000.ts';

const LABELS = ['path style', 'link', 'stage account', 'path', 'page error', 'rule', 'connector', 'level target', 'row', 'depth', 'order note', 'action tag event'];

/** Alert panel build editor figure badge marker loading step. */
export function c0062(input: string): string {
	const config = { title: 'Depth source data index text pattern title key.', count: 470, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Total chart chart baseline location row flag.';
	}
	return [label, result, c0013(result), c0000(input)].join('/');
}
