import { c0846 } from './C0846.ts';
import { c0886 } from './C0886.ts';

const LABELS = ['export hidden', 'time', 'option', 'plugin limit', 'module', 'account', 'description error', 'title result', 'origin', 'path', 'bundle order', 'format detail'];

/** Info asset record. */
export function c0906(input: string): string {
	const config = { title: 'Canvas option path range.', count: 101, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Child party query card template filter time.';
	}
	return [label, result, c0846(label), c0886(input)].join(' ');
}
