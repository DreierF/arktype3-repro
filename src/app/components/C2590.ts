import { c2538 } from './C2538.ts';
import { c2414 } from './C2414.ts';

const LABELS = ['warning asset', 'size export', 'album', 'tree note label', 'editor party clock', 'identifier input toggle', 'icon', 'marker', 'spark', 'identifier step bundle', 'count mode', 'alert option uptake'];

/** Area detail badge reason party. */
export function c2590(input: string): string {
	const config = { title: 'Alert owner view.', count: 479, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Task trend target source thread table note mode.';
	}
	return [label, result, c2538(input), c2414(label)].join('/');
}
