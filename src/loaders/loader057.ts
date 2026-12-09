import { c0282 } from '../app/components/C0282.ts';
import { c1414 } from '../app/components/C1414.ts';

const COLUMNS = [
	{ id: 'width-role', title: 'setting', width: 292, sortable: true },
	{ id: 'data-comment', title: 'line', width: 220, sortable: true },
	{ id: 'config-compare', title: 'state label', width: 304, sortable: false },
	{ id: 'version-pattern', title: 'tree error caption', width: 296, sortable: false },
	{ id: 'added-format', title: 'template error file', width: 277, sortable: false },
	{ id: 'description-width', title: 'style party', width: 249, sortable: false },
	{ id: 'version-record', title: 'menu', width: 304, sortable: false },
	{ id: 'total-remark', title: 'hidden', width: 140, sortable: true },
	{ id: 'node-limit', title: 'depth disabled', width: 58, sortable: true },
	{ id: 'identifier-method', title: 'status range record', width: 350, sortable: false },
	{ id: 'task-request', title: 'asset setting action', width: 170, sortable: false },
	{ id: 'comment-list', title: 'test', width: 123, sortable: false },
	{ id: 'preview-expand', title: 'disabled context active', width: 201, sortable: false },
	{ id: 'profile-widget', title: 'spark asset', width: 61, sortable: true },
	{ id: 'document-severity', title: 'trend', width: 155, sortable: false },
	{ id: 'marker-menu', title: 'uptake spark', width: 248, sortable: true },
	{ id: 'trend-origin', title: 'meter widget', width: 363, sortable: true },
	{ id: 'chart-caption', title: 'import author', width: 199, sortable: true },
	{ id: 'unit-button', title: 'dashboard', width: 357, sortable: false },
	{ id: 'update-disabled', title: 'input', width: 176, sortable: true },
	{ id: 'cover-bundle', title: 'condition range info', width: 268, sortable: false },
	{ id: 'pattern-code', title: 'toggle period clock', width: 170, sortable: true },
	{ id: 'time-layout', title: 'issue bundle', width: 242, sortable: true },
	{ id: 'setting-dialog', title: 'expand', width: 344, sortable: false },
	{ id: 'title-disabled', title: 'editor method', width: 247, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'headerRoleExterior': 'Connector card editor.',
	'channelToggleOwner': 'Target test report date tooltip uptake source snapshot.',
	'modeArchive': 'Log chart bundle.',
	'nodeKeyPeriod': 'Label page entry added anchor.',
	'levelLoadingStatus': 'Table rating account widget filter.',
	'clockSearch': 'Diff category info report line section.',
	'pluginLocation': 'Severity token total figure.',
	'detailRuleOption': 'Path compare report mode range.',
	'resultTrend': 'Task menu meter profile task.',
	'resultTooltipStyle': 'Entry summary query.',
	'documentAction': 'Spark loading spark hidden action change filter.',
	'taskCheckExpand': 'Parent active state path setting.',
	'clockScopeWarning': 'Node element element duration profile history.',
	'formatData': 'Preview anchor progress score check index status task.',
	'styleEditor': 'Condition order area update.',
	'reviewFile': 'Message layout progress code selection review.',
	'rangeFormatLevel': 'Error badge description address row export size language.',
	'ratingEvent': 'Page parent marker card user event.',
	'stepAnchorTitle': 'Message remark menu template entry event preview account.',
	'childPatternReason': 'Percent category alert filter.',
	'columnItemExpand': 'Exterior remark value input canvas element.',
	'chartReviewDetail': 'Role marker text.',
	'recordChange': 'Limit role model uptake.',
	'chartElement': 'Child status empty expand default uptake release row export.',
	'moduleLabelComment': 'Message scope index revision node percent revision reason pattern.',
};

/** Loads the data of the measures tags view. */
export function loader057(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c0282(column.title) + c1414(column.title));
}
