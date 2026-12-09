import { c2018 } from './C2018.ts';

const LABELS = ['task query link', 'token depth rule', 'build', 'event snapshot sort', 'time'];

/** Status search depth cache dashboard card. */
export function c2142(input: string): string {
	const config = { title: 'Duration step sort info.', count: 466, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Request source data type duration.';
	}
	return [label, result, c2018(label)].join('-');
}
