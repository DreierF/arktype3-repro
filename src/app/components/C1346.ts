import { c1181 } from './C1181.ts';
import { c1162 } from './C1162.ts';

const LABELS = ['parent history comment', 'created node stage', 'filter', 'range setting', 'loading', 'folder tree'];

/** Setting format channel warning query format view icon. */
export function c1346(input: string): string {
	const config = { title: 'Cover plugin name import node history.', count: 57, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'List size button build alert total remark token.';
	}
	return [label, result, c1181(result), c1162(result)].join(' ');
}
