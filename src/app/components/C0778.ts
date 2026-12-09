import { c0710 } from './C0710.ts';

const LABELS = ['default baseline disabled', 'tooltip baseline', 'link', 'dependency message', 'caption rating', 'table remark import', 'depth trend cover', 'size revision size'];

/** Check folder owner cover. */
export function c0778(input: string): string {
	const config = { title: 'Flag line revision profile import format state key.', count: 808, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Plugin label editor.';
	}
	return [label, result, c0710(input)].join('-');
}
