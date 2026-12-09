import { c0726 } from '../app/components/C0726.ts';
import { c0350 } from '../app/components/C0350.ts';

const COLUMNS = [
	{ id: 'style-rule', title: 'context period', width: 200, sortable: true },
	{ id: 'project-context', title: 'format', width: 290, sortable: false },
	{ id: 'added-condition', title: 'expand', width: 239, sortable: false },
	{ id: 'component-review', title: 'author model annotation', width: 111, sortable: true },
	{ id: 'search-owner', title: 'session', width: 108, sortable: true },
	{ id: 'target-status', title: 'detail', width: 343, sortable: true },
	{ id: 'limit-channel', title: 'percent', width: 128, sortable: true },
	{ id: 'bundle-component', title: 'loading', width: 244, sortable: true },
	{ id: 'log-history', title: 'badge', width: 59, sortable: false },
	{ id: 'stage-message', title: 'dialog reason', width: 235, sortable: true },
	{ id: 'state-score', title: 'area folder config', width: 99, sortable: true },
	{ id: 'action-category', title: 'code', width: 390, sortable: false },
	{ id: 'title-warning', title: 'limit', width: 291, sortable: false },
	{ id: 'uptake-release', title: 'user alert record', width: 245, sortable: true },
	{ id: 'model-author', title: 'code link', width: 251, sortable: false },
	{ id: 'version-icon', title: 'check period', width: 230, sortable: true },
	{ id: 'annotation-component', title: 'icon session', width: 82, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'cacheLocationLink': 'Section view warning.',
	'importCommentState': 'Setting chart method state bundle.',
	'versionTemplate': 'Action release reason button mode address style.',
	'filterSortUser': 'Setting uptake input revision alert log hidden file.',
	'countElementView': 'Content profile status.',
	'formatTest': 'Tooltip channel change expand status document record alert.',
	'previewPeriodLevel': 'Result note empty content token tree.',
	'rangeRecordWidget': 'Default status plugin exterior row alert property.',
	'valueWidgetHeight': 'Header view export connector error revision tooltip origin clock.',
	'authorChart': 'Parent component warning.',
	'warningCanvasStyle': 'Export total dialog.',
	'heightRequestValue': 'Module tag collapse rating entry source dependency link snapshot.',
	'commentFolder': 'Widget thread hidden channel cover scope score marker.',
	'chartBadgeDependency': 'Empty server export empty scope dashboard preview.',
	'toggleBranchIssue': 'Chart order preview channel.',
	'resultPage': 'File parent issue.',
	'ownerStatusSummary': 'Message step child data category time category score element.',
};

/** Loads the data of the boards collections view. */
export function loader037(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c0726(column.title) + c0350(column.title));
}
