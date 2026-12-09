import { c0457 } from './C0457.ts';
import { c0403 } from './C0403.ts';
import { c0358 } from './C0358.ts';

const LABELS = ['query log', 'archive time', 'tag snapshot', 'limit count position', 'duration query exterior', 'warning caption template', 'user build query'];

/** Order location channel reason chart dialog area filter list. */
export function c0466(input: string): string {
	const config = { title: 'Component setting size area created.', count: 415, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Loading detail language address result line progress.';
	}
	return [label, result, c0457(result.slice(1)), c0403(result.slice(1)), c0358(result)].join('/');
}
