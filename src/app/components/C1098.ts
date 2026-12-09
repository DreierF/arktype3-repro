import { c1032 } from './C1032.ts';
import { c0988 } from './C0988.ts';

const LABELS = ['scope', 'owner comment directory', 'config', 'language data', 'pattern', 'label trend', 'card range caption', 'content', 'text value', 'tag'];

/** Message field item expand branch uptake field. */
export function c1098(input: string): string {
	const config = { title: 'Loading index warning language tag stage.', count: 351, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Hidden loading compare menu info score.';
	}
	return [label, result, c1032(label), c0988(result)].join('/');
}
