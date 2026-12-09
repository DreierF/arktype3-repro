import { c1871 } from './C1871.ts';

const LABELS = ['table', 'note status', 'test stage', 'link detail model', 'component icon disabled', 'data menu'];

/** Order connector range. */
export function c1990(input: string): string {
	const config = { title: 'Unit chart account empty.', count: 364, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'File server directory mode setting.';
	}
	return [label, result, c1871(result)].join('-');
}
