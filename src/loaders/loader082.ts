import { c2140 } from '../app/components/C2140.ts';
import { c1064 } from '../app/components/C1064.ts';

const COLUMNS = [
	{ id: 'location-record', title: 'widget caption', width: 339, sortable: true },
	{ id: 'order-sort', title: 'unit flag', width: 289, sortable: true },
	{ id: 'message-export', title: 'property flag height', width: 159, sortable: true },
	{ id: 'error-thread', title: 'dialog', width: 378, sortable: false },
	{ id: 'editor-format', title: 'width', width: 286, sortable: true },
	{ id: 'widget-clock', title: 'count time', width: 164, sortable: false },
	{ id: 'code-default', title: 'user marker', width: 255, sortable: true },
	{ id: 'diff-channel', title: 'stage component filter', width: 279, sortable: true },
	{ id: 'label-message', title: 'order', width: 218, sortable: false },
	{ id: 'origin-setting', title: 'tag size', width: 96, sortable: true },
	{ id: 'order-icon', title: 'child check', width: 211, sortable: false },
	{ id: 'channel-level', title: 'info state query', width: 177, sortable: false },
	{ id: 'order-alert', title: 'import', width: 225, sortable: true },
	{ id: 'editor-default', title: 'origin', width: 309, sortable: true },
	{ id: 'group-widget', title: 'period', width: 315, sortable: true },
	{ id: 'limit-trend', title: 'dialog', width: 210, sortable: true },
	{ id: 'template-update', title: 'value directory', width: 86, sortable: false },
	{ id: 'figure-channel', title: 'range icon profile', width: 86, sortable: true },
	{ id: 'issue-bundle', title: 'depth created', width: 386, sortable: false },
	{ id: 'diff-status', title: 'filter baseline preview', width: 285, sortable: true },
	{ id: 'anchor-language', title: 'step step', width: 262, sortable: true },
	{ id: 'warning-caption', title: 'size build', width: 382, sortable: true },
	{ id: 'party-added', title: 'type profile', width: 276, sortable: false },
	{ id: 'scope-connector', title: 'canvas', width: 329, sortable: false },
	{ id: 'option-table', title: 'version', width: 101, sortable: false },
	{ id: 'menu-pattern', title: 'property owner count', width: 44, sortable: false },
	{ id: 'tree-percent', title: 'name', width: 258, sortable: true },
	{ id: 'name-disabled', title: 'group', width: 371, sortable: false },
	{ id: 'total-folder', title: 'project source', width: 143, sortable: false },
	{ id: 'option-trend', title: 'input', width: 41, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'moduleFigure': 'Panel code baseline description count.',
	'selectionDirectoryProgress': 'Check context depth depth option entry filter.',
	'levelSettingFilter': 'Range filter result.',
	'assetModelOption': 'Type message label cache version clock canvas.',
	'categoryFlag': 'Account cache version import disabled.',
	'bundleClockPeriod': 'Server hidden row uptake range.',
	'emptyChildBranch': 'Label unit duration mode.',
	'ruleValue': 'Time severity unit archive warning.',
	'linkTargetCache': 'Project editor tag setting view time.',
	'configLayoutList': 'Search tag node role party text height.',
	'textExpand': 'Created module profile.',
	'lineNodeMeter': 'Label figure content address.',
	'errorCacheTable': 'Index token format connector origin.',
	'reportDialogScore': 'Warning author marker detail import condition period marker profile.',
	'entryDiffSeverity': 'Tag total created owner score step plugin content record.',
	'modeDialogConfig': 'Button range cache hidden.',
	'activeComponent': 'Scope key server result position.',
	'commentChannel': 'Model duration revision view revision query.',
	'countAreaOrder': 'Level disabled album size info change button branch request.',
	'configResultField': 'Node path path caption view dialog test progress.',
	'versionLimitHidden': 'Note editor chart.',
	'textAuthor': 'Server input change text default depth depth position.',
	'documentSearch': 'Config build parent disabled header.',
	'dateSelectionAnnotation': 'Canvas card editor note review row identifier issue.',
	'ownerState': 'Option selection filter duration.',
	'testList': 'Summary source data error profile thread parent document.',
	'categoryMarker': 'Spark remark project branch layout test label.',
	'titleLevelCache': 'Progress level role.',
	'archiveReason': 'Spark created preview name.',
	'treeNameProgress': 'Action user link module option.',
};

/** Loads the data of the workspace agent-config view. */
export function loader082(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c2140(column.title) + c1064(column.title));
}
