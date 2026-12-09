import { c2829 } from '../app/components/C2829.ts';
import { c0168 } from '../app/components/C0168.ts';

const COLUMNS = [
	{ id: 'directory-log', title: 'event status', width: 284, sortable: false },
	{ id: 'button-identifier', title: 'folder header element', width: 101, sortable: false },
	{ id: 'size-created', title: 'flag format issue', width: 133, sortable: false },
	{ id: 'name-widget', title: 'widget list message', width: 343, sortable: true },
	{ id: 'origin-dashboard', title: 'width', width: 388, sortable: true },
	{ id: 'compare-author', title: 'icon', width: 252, sortable: false },
	{ id: 'update-branch', title: 'time report level', width: 366, sortable: true },
	{ id: 'error-category', title: 'identifier column', width: 282, sortable: true },
	{ id: 'author-option', title: 'status tooltip field', width: 368, sortable: false },
	{ id: 'version-code', title: 'alert', width: 108, sortable: true },
	{ id: 'item-name', title: 'flag', width: 89, sortable: false },
	{ id: 'percent-snapshot', title: 'location build', width: 288, sortable: true },
	{ id: 'plugin-chart', title: 'detail thread', width: 388, sortable: true },
	{ id: 'page-parent', title: 'collapse duration', width: 187, sortable: false },
	{ id: 'version-origin', title: 'remark', width: 190, sortable: false },
	{ id: 'user-directory', title: 'view toggle', width: 150, sortable: false },
	{ id: 'event-state', title: 'warning', width: 354, sortable: true },
	{ id: 'style-added', title: 'step', width: 205, sortable: true },
	{ id: 'session-condition', title: 'chart document', width: 77, sortable: true },
	{ id: 'selection-query', title: 'module', width: 213, sortable: true },
	{ id: 'compare-status', title: 'sort rating', width: 122, sortable: true },
	{ id: 'format-issue', title: 'card', width: 123, sortable: true },
	{ id: 'chart-account', title: 'depth canvas', width: 354, sortable: true },
	{ id: 'panel-source', title: 'row role format', width: 210, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'treeDate': 'Request config index list chart rule annotation filter user.',
	'listLayout': 'Header change added update cover stage.',
	'captionChannel': 'Button config depth period.',
	'createdPreviewCount': 'Rating account detail panel profile count.',
	'emptyValue': 'Panel channel chart.',
	'recordLimit': 'Step empty index.',
	'diffDocument': 'Line report update report marker revision.',
	'channelMeter': 'Change menu warning dependency build profile total child server.',
	'tableFilterCover': 'Version page project album panel uptake asset.',
	'trendServer': 'Snapshot loading label label data active added uptake.',
	'remarkChartAnnotation': 'Toggle method status item progress folder description dashboard.',
	'documentWidthAsset': 'Source child label.',
	'typeRating': 'User summary event.',
	'testIssueComponent': 'Remark loading disabled code.',
	'groupOptionText': 'Remark revision total active issue filter node scope.',
	'summaryAction': 'Diff step event icon condition.',
	'inputScore': 'Label server group progress link preview table.',
	'depthProgress': 'Section search progress update dialog trend.',
	'itemHealth': 'Alert target alert element import type snapshot format item.',
	'projectChartCheck': 'Hidden button unit input project.',
	'panelComponent': 'Dialog tooltip level empty party width document.',
	'ownerConfigSection': 'Origin chart file pattern rating text mode hidden.',
	'searchIndex': 'Canvas label channel channel.',
	'editorTask': 'List path diff channel action input depth height.',
};

/** Loads the data of the workspace template-compare view. */
export function loader062(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c2829(column.title) + c0168(column.title));
}
