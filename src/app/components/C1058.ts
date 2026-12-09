import { c0908 } from './C0908.ts';
import { c0985 } from './C0985.ts';

const LABELS = ['column', 'test', 'version', 'range', 'snapshot language', 'query title info', 'owner folder', 'collapse', 'preview compare tree', 'cache tooltip'];

/** Owner section compare update depth user marker key note. */
export function c1058(input: string): string {
	const config = { title: 'Format update directory.', count: 205, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Issue code count review baseline version.';
	}
	return [label, result, c0908(label), c0985(input)].join(' ');
}
