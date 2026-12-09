import { c0979 } from '../app/components/C0979.ts';
import { c1019 } from '../app/components/C1019.ts';

const COLUMNS = [
	{ id: 'link-method', title: 'sort', width: 143, sortable: false },
	{ id: 'panel-field', title: 'uptake history tooltip', width: 170, sortable: false },
	{ id: 'reason-annotation', title: 'record description icon', width: 359, sortable: true },
	{ id: 'method-count', title: 'option area', width: 390, sortable: false },
	{ id: 'branch-disabled', title: 'filter address', width: 398, sortable: false },
	{ id: 'session-duration', title: 'address', width: 180, sortable: true },
	{ id: 'owner-detail', title: 'input', width: 109, sortable: false },
	{ id: 'snapshot-build', title: 'label history', width: 361, sortable: true },
	{ id: 'remark-icon', title: 'info tooltip', width: 329, sortable: false },
	{ id: 'index-cache', title: 'stage severity', width: 328, sortable: true },
	{ id: 'range-figure', title: 'description', width: 294, sortable: true },
	{ id: 'duration-value', title: 'card target', width: 252, sortable: false },
	{ id: 'revision-rating', title: 'area', width: 368, sortable: true },
	{ id: 'project-column', title: 'meter baseline label', width: 324, sortable: true },
	{ id: 'history-column', title: 'input trend', width: 294, sortable: true },
	{ id: 'compare-table', title: 'mode mode layout', width: 143, sortable: true },
	{ id: 'folder-time', title: 'total', width: 76, sortable: false },
	{ id: 'sort-owner', title: 'archive entry', width: 383, sortable: true },
	{ id: 'info-flag', title: 'connector annotation', width: 205, sortable: false },
	{ id: 'profile-context', title: 'content flag', width: 188, sortable: false },
	{ id: 'event-note', title: 'option warning target', width: 360, sortable: false },
	{ id: 'origin-index', title: 'cache', width: 333, sortable: false },
	{ id: 'uptake-panel', title: 'content update total', width: 54, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'branchCode': 'Source created search content.',
	'canvasWidth': 'Tooltip active range sort.',
	'importParty': 'Stage badge area profile button review line node.',
	'pluginModeTree': 'Order row language card default.',
	'dependencyTooltipStage': 'Marker header count uptake.',
	'dataIndex': 'Message element section source canvas title content percent.',
	'actionNote': 'Added description condition layout bundle.',
	'emptyBundle': 'Page uptake event property entry review.',
	'listLayoutServer': 'Template period pattern hidden entry trend content.',
	'heightSize': 'Author warning canvas description label.',
	'toggleRange': 'Section exterior content scope owner revision request request item.',
	'styleBaselineSize': 'Item anchor toggle index build tag preview dialog.',
	'limitAction': 'Row clock hidden.',
	'lineStyleName': 'Content parent cache directory.',
	'commentNodeInfo': 'Total asset dialog data parent height chart level.',
	'threadIndexCompare': 'Connector detail remark baseline alert progress badge.',
	'progressDialogLayout': 'Property summary note import key meter health.',
	'styleOrder': 'Check rating alert history value note pattern.',
	'ruleArchive': 'Button import style trend.',
	'remarkDialog': 'Dialog category search size position badge error.',
	'ruleFigureLayout': 'Property issue component.',
	'authorTemplateIcon': 'Duration time warning version archive.',
	'propertyNodeStatus': 'Owner flag caption change item editor page import limit.',
};

/** Loads the data of the user notifications view. */
export function loader132(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c0979(column.title) + c1019(column.title));
}
