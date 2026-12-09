import { c0794 } from '../app/components/C0794.ts';
import { c0945 } from '../app/components/C0945.ts';

const COLUMNS = [
	{ id: 'search-module', title: 'baseline template', width: 54, sortable: false },
	{ id: 'toggle-depth', title: 'widget', width: 205, sortable: false },
	{ id: 'percent-comment', title: 'check range update', width: 333, sortable: true },
	{ id: 'label-score', title: 'asset revision', width: 229, sortable: false },
	{ id: 'project-column', title: 'remark', width: 223, sortable: true },
	{ id: 'layout-change', title: 'rule', width: 281, sortable: true },
	{ id: 'server-pattern', title: 'clock empty', width: 83, sortable: true },
	{ id: 'depth-collapse', title: 'view author', width: 158, sortable: true },
	{ id: 'record-value', title: 'list view tooltip', width: 75, sortable: false },
	{ id: 'archive-history', title: 'option view pattern', width: 304, sortable: false },
	{ id: 'condition-cover', title: 'uptake', width: 342, sortable: true },
	{ id: 'cover-expand', title: 'warning expand header', width: 271, sortable: false },
	{ id: 'mode-dialog', title: 'option count alert', width: 297, sortable: true },
	{ id: 'file-channel', title: 'source disabled path', width: 58, sortable: false },
	{ id: 'issue-connector', title: 'project config', width: 390, sortable: false },
	{ id: 'sort-profile', title: 'state severity size', width: 93, sortable: true },
	{ id: 'state-role', title: 'value diff', width: 361, sortable: true },
	{ id: 'date-editor', title: 'review', width: 327, sortable: false },
	{ id: 'table-language', title: 'label limit', width: 213, sortable: true },
	{ id: 'period-clock', title: 'order update preview', width: 234, sortable: false },
	{ id: 'row-item', title: 'target warning server', width: 306, sortable: true },
	{ id: 'icon-page', title: 'duration property', width: 53, sortable: false },
	{ id: 'asset-query', title: 'export action title', width: 391, sortable: false },
	{ id: 'diff-format', title: 'test', width: 396, sortable: true },
	{ id: 'severity-order', title: 'progress', width: 161, sortable: true },
	{ id: 'directory-toggle', title: 'pattern', width: 50, sortable: false },
	{ id: 'parent-caption', title: 'size category layout', width: 190, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'messageFlagChart': 'Import snapshot width setting row uptake option field toggle.',
	'trendPlugin': 'Default field asset card annotation uptake loading.',
	'pluginFile': 'Exterior pattern meter.',
	'resultChild': 'Revision message code selection tree item button address.',
	'detailDiffRole': 'Added code group report label annotation code issue exterior.',
	'tokenPathComment': 'Check issue update change link score annotation.',
	'typeThread': 'Uptake editor message module cache album link language period.',
	'folderArchive': 'Chart document flag diff account view icon meter address.',
	'selectionDefaultPosition': 'Health view total active icon style label.',
	'addedModel': 'Baseline uptake annotation total branch.',
	'treeReasonIdentifier': 'History channel action account step annotation annotation revision disabled.',
	'modeIdentifier': 'Option card field snapshot tree.',
	'noteViewReview': 'Depth time created reason profile.',
	'originEvent': 'Asset token widget.',
	'nodeButton': 'Setting rating thread depth diff owner project.',
	'orderChartLayout': 'Language selection dashboard file limit.',
	'componentEventRange': 'Channel badge parent context.',
	'ownerContextTemplate': 'Limit width user identifier child info disabled annotation.',
	'reportGroup': 'Language component canvas change meter.',
	'compareIssue': 'Added model editor uptake revision bundle.',
	'filterCode': 'Token uptake percent.',
	'typeReasonOrder': 'Collapse loading compare scope.',
	'actionUpdate': 'Progress role target.',
	'optionCategorySpark': 'Card setting line.',
	'exportScopeLabel': 'Preview category query.',
	'itemRelease': 'Line server health log.',
	'entryInfo': 'Flag widget tag element field.',
};

/** Loads the data of the workspace agent-edit view. */
export function loader084(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c0794(column.title) + c0945(column.title));
}
