import { c2220 } from './C2220.ts';

const LABELS = ['summary', 'figure document value', 'field action history', 'empty row report', 'template project', 'change message header', 'asset rule reason', 'meter'];

/** Node tooltip area time. */
export function c2398(input: string): string {
	const config = { title: 'Label height bundle profile index.', count: 821, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Limit party info preview node width.';
	}
	return [label, result, c2220(label)].join('/');
}
