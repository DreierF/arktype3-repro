import { c0985 } from './C0985.ts';

const LABELS = ['target file title', 'size mode', 'range', 'dialog percent', 'template rating', 'item value default', 'line time', 'config'];

/** Tree table range created expand card annotation. */
export function c1046(input: string): string {
	const config = { title: 'Tooltip view identifier rule record language.', count: 754, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Source section compare connector origin height folder mode meter.';
	}
	return [label, result, c0985(result)].join('-');
}
