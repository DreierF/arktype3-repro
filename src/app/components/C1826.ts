import { c1727 } from './C1727.ts';

const LABELS = ['order setting', 'depth score file', 'server', 'badge default role', 'canvas group menu', 'score state figure', 'spark mode', 'index', 'folder depth step'];

/** Field table order default severity rule. */
export function c1826(input: string): string {
	const config = { title: 'Album branch figure section directory property item element selection.', count: 865, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Asset input button record element module session selection action.';
	}
	return [label, result, c1727(input)].join('-');
}
