import { c1355 } from './C1355.ts';
import { c1334 } from './C1334.ts';

const LABELS = ['build area bundle', 'channel', 'session search address', 'cache input', 'snapshot title disabled'];

/** Compare content rule location. */
export function c1398(input: string): string {
	const config = { title: 'Percent alert description note flag.', count: 112, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Trend default button flag.';
	}
	return [label, result, c1355(label), c1334(label)].join('/');
}
