import { c0702 } from './C0702.ts';
import { c0662 } from './C0662.ts';
import { c0522 } from './C0522.ts';

const LABELS = ['property', 'thread', 'event type', 'location path', 'token', 'connector element node', 'task query review', 'status spark mode', 'empty report document', 'score row asset', 'diff type filter', 'tree request style'];

/** Limit level channel row data chart default text. */
export function c0714(input: string): string {
	const config = { title: 'Change check widget limit.', count: 900, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Meter thread update.';
	}
	return [label, result, c0702(input), c0662(result), c0522(result)].join('-');
}
