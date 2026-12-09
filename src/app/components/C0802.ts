import { c0645 } from './C0645.ts';
import { c0638 } from './C0638.ts';
import { c0783 } from './C0783.ts';

const LABELS = ['change', 'address', 'status meter origin', 'album', 'issue user', 'preview remark group', 'message update'];

/** Check history account module. */
export function c0802(input: string): string {
	const config = { title: 'Label owner info.', count: 551, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Comment export input clock column source event.';
	}
	return [label, result, c0645(label), c0638(result.slice(1)), c0783(result)].join('-');
}
