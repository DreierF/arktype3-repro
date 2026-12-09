import { c0662 } from '../app/components/C0662.ts';
import { c2117 } from '../app/components/C2117.ts';

const COLUMNS = [
	{ id: 'project-cover', title: 'identifier preview value', width: 272, sortable: true },
	{ id: 'folder-search', title: 'task', width: 94, sortable: false },
	{ id: 'query-history', title: 'error document period', width: 327, sortable: true },
	{ id: 'state-header', title: 'connector method', width: 115, sortable: false },
	{ id: 'identifier-severity', title: 'channel', width: 329, sortable: false },
	{ id: 'action-build', title: 'selection index', width: 352, sortable: true },
	{ id: 'asset-option', title: 'event', width: 348, sortable: true },
	{ id: 'severity-event', title: 'rating', width: 180, sortable: true },
	{ id: 'module-issue', title: 'reason position', width: 72, sortable: false },
	{ id: 'rule-author', title: 'task line', width: 284, sortable: false },
	{ id: 'change-diff', title: 'label', width: 356, sortable: true },
	{ id: 'language-branch', title: 'dashboard format limit', width: 202, sortable: true },
	{ id: 'marker-loading', title: 'rule template period', width: 325, sortable: true },
	{ id: 'context-duration', title: 'field', width: 369, sortable: false },
	{ id: 'album-collapse', title: 'server link identifier', width: 260, sortable: true },
	{ id: 'owner-uptake', title: 'result', width: 59, sortable: false },
	{ id: 'type-address', title: 'document', width: 99, sortable: true },
	{ id: 'dialog-collapse', title: 'property widget', width: 174, sortable: true },
	{ id: 'party-title', title: 'depth search', width: 279, sortable: true },
	{ id: 'table-uptake', title: 'selection', width: 348, sortable: false },
	{ id: 'export-setting', title: 'empty mode', width: 296, sortable: true },
	{ id: 'order-loading', title: 'branch active', width: 248, sortable: false },
	{ id: 'remark-chart', title: 'revision percent text', width: 307, sortable: false },
	{ id: 'disabled-widget', title: 'request', width: 118, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'filterEntryClock': 'Panel method property type import row depth.',
	'dependencyWidgetParent': 'Mode category filter reason owner query review.',
	'styleDepth': 'Condition hidden rule uptake.',
	'orderAssetHeight': 'Progress archive bundle.',
	'compareSessionPeriod': 'Toggle menu added directory.',
	'positionLanguage': 'File menu active dependency target rule range issue.',
	'modelQueryButton': 'Diff folder language dependency toggle origin author layout.',
	'limitLocation': 'Context remark marker.',
	'languageSize': 'Type snapshot step error model branch group.',
	'heightStep': 'Position rating area author detail remark height category component.',
	'figureMarker': 'View diff line value thread.',
	'settingToken': 'Key config range profile collapse index.',
	'alertChangePath': 'Path health marker parent model.',
	'dependencyToken': 'Dialog party spark severity menu figure disabled menu.',
	'pluginSession': 'Meter server bundle.',
	'depthToken': 'Connector unit key disabled template.',
	'settingBuildClock': 'Index progress canvas toggle format branch.',
	'areaMode': 'Collapse icon result entry element.',
	'viewDashboard': 'Log input language thread address revision origin.',
	'requestClock': 'List rating empty.',
	'modelServerReport': 'Compare origin connector style collapse step channel channel.',
	'keyStage': 'Name toggle baseline spark archive branch detail stage.',
	'tokenBadgeType': 'Export tooltip user empty origin.',
	'canvasHiddenModel': 'Sort party connector expand import directory meter.',
};

/** Loads the data of the reports overview view. */
export function loader021(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c0662(column.title) + c2117(column.title));
}
