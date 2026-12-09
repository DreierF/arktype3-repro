import { c2861 } from '../app/components/C2861.ts';
import { c0859 } from '../app/components/C0859.ts';

const COLUMNS = [
	{ id: 'category-issue', title: 'level task name', width: 296, sortable: false },
	{ id: 'dependency-badge', title: 'default time meter', width: 207, sortable: false },
	{ id: 'row-state', title: 'log', width: 257, sortable: false },
	{ id: 'rating-list', title: 'report', width: 302, sortable: false },
	{ id: 'tree-total', title: 'section default parent', width: 150, sortable: false },
	{ id: 'content-category', title: 'exterior', width: 149, sortable: true },
	{ id: 'remark-spark', title: 'token severity release', width: 276, sortable: false },
	{ id: 'chart-history', title: 'chart snapshot', width: 131, sortable: true },
	{ id: 'module-input', title: 'order result canvas', width: 68, sortable: false },
	{ id: 'size-title', title: 'address import', width: 384, sortable: false },
	{ id: 'canvas-empty', title: 'property period key', width: 377, sortable: true },
	{ id: 'change-config', title: 'report', width: 53, sortable: false },
	{ id: 'rating-project', title: 'file expand issue', width: 294, sortable: false },
	{ id: 'property-row', title: 'info baseline rating', width: 264, sortable: true },
	{ id: 'flag-editor', title: 'context period', width: 101, sortable: true },
	{ id: 'size-order', title: 'tag tree rule', width: 325, sortable: true },
	{ id: 'remark-change', title: 'task model input', width: 373, sortable: true },
	{ id: 'account-branch', title: 'snapshot', width: 207, sortable: false },
	{ id: 'selection-clock', title: 'link flag history', width: 162, sortable: true },
	{ id: 'style-history', title: 'branch comment', width: 210, sortable: true },
	{ id: 'meter-canvas', title: 'range', width: 108, sortable: false },
	{ id: 'rating-code', title: 'request link clock', width: 334, sortable: true },
	{ id: 'summary-account', title: 'content card toggle', width: 309, sortable: false },
	{ id: 'state-active', title: 'file', width: 237, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'optionLog': 'List mode level index status setting parent.',
	'logDialog': 'Baseline spark query tree section.',
	'folderQueryFlag': 'Branch component test summary file expand.',
	'contentActive': 'File release rule type account.',
	'noteClockCheck': 'Directory album parent.',
	'keyColumnDocument': 'Report duration area rule expand empty account style.',
	'userTextImport': 'Range icon action time.',
	'entryIssueDetail': 'Method module channel history method.',
	'dataNodeImport': 'Module section area info remark active.',
	'actionInfo': 'Compare toggle search revision active log change project.',
	'rowDialog': 'Type type active scope health width language.',
	'tooltipDurationArea': 'Path uptake exterior category.',
	'percentFilter': 'Record archive diff path profile active info group table.',
	'targetCountState': 'Remark address toggle log node input content chart.',
	'commentUpdate': 'Update range note.',
	'serverItemProject': 'Icon figure data baseline panel format status address.',
	'formatCode': 'Search table language rule group import pattern view.',
	'updateDetailMarker': 'Key added line anchor rule baseline.',
	'codeLocationEntry': 'Row severity snapshot file header type.',
	'accountCount': 'Status index size log mode figure.',
	'summaryItemAction': 'Pattern child anchor cache.',
	'sourceDescription': 'Layout group style task directory.',
	'changeCondition': 'Location context loading.',
	'tokenValueDate': 'History rating export.',
};

/** Loads the data of the events ticket view. */
export function loader003(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c2861(column.title) + c0859(column.title));
}
