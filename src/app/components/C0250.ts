import { c0091 } from './C0091.ts';
import { c0121 } from './C0121.ts';

const LABELS = ['pattern key cache', 'channel', 'version range', 'clock identifier import', 'filter warning time', 'created', 'disabled exterior filter'];

/** Dialog node compare info compare document compare table index. */
export function c0250(input: string): string {
	const config = { title: 'Change list rule depth build label.', count: 258, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Health result description.';
	}
	return [label, result, c0091(result.slice(1)), c0121(label)].join('-');
}
