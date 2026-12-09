import { c1328 } from '../app/components/C1328.ts';
import { c2290 } from '../app/components/C2290.ts';

const COLUMNS = [
	{ id: 'entry-label', title: 'created check width', width: 250, sortable: true },
	{ id: 'bundle-percent', title: 'origin empty', width: 317, sortable: true },
	{ id: 'loading-session', title: 'icon layout session', width: 206, sortable: true },
	{ id: 'position-input', title: 'warning', width: 236, sortable: false },
	{ id: 'figure-dialog', title: 'severity', width: 323, sortable: true },
	{ id: 'spark-event', title: 'record added', width: 297, sortable: false },
	{ id: 'created-scope', title: 'request order', width: 273, sortable: false },
	{ id: 'canvas-project', title: 'menu', width: 373, sortable: false },
	{ id: 'severity-item', title: 'duration', width: 223, sortable: true },
	{ id: 'default-badge', title: 'user status cover', width: 178, sortable: false },
	{ id: 'title-step', title: 'remark order toggle', width: 382, sortable: true },
	{ id: 'flag-alert', title: 'child', width: 373, sortable: false },
	{ id: 'uptake-type', title: 'view baseline', width: 388, sortable: false },
	{ id: 'change-level', title: 'directory', width: 141, sortable: false },
	{ id: 'section-empty', title: 'type order format', width: 305, sortable: true },
	{ id: 'condition-dashboard', title: 'change', width: 170, sortable: true },
	{ id: 'state-period', title: 'dashboard canvas step', width: 369, sortable: true },
	{ id: 'created-preview', title: 'note', width: 120, sortable: false },
	{ id: 'history-baseline', title: 'content link header', width: 195, sortable: true },
	{ id: 'status-query', title: 'anchor expand', width: 325, sortable: true },
	{ id: 'language-scope', title: 'tooltip source', width: 268, sortable: true },
	{ id: 'tag-event', title: 'update option step', width: 297, sortable: true },
	{ id: 'folder-title', title: 'caption token', width: 95, sortable: false },
	{ id: 'origin-size', title: 'remark spark group', width: 162, sortable: true },
	{ id: 'comment-plugin', title: 'role', width: 184, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'bundlePeriodSummary': 'Layout branch compare.',
	'collapsePeriodRequest': 'Node group preview stage period list.',
	'summaryEntry': 'Caption list label duration total search query content version.',
	'reportTitle': 'Identifier owner page document icon party anchor range config.',
	'limitSize': 'Record module version scope version.',
	'infoUserTotal': 'Profile text order.',
	'iconCode': 'Info check thread card field account.',
	'documentListToken': 'Button time value folder text rule method search uptake.',
	'widgetBranchRemark': 'Added name text export asset update widget file.',
	'queryOptionQuery': 'User toggle log.',
	'directoryCacheMode': 'Task created area update.',
	'keySectionExpand': 'Unit annotation state component.',
	'exteriorActiveBadge': 'Detail unit default token account node cache.',
	'conditionMessageWidget': 'Config stage entry type context error warning stage property.',
	'releaseDepthText': 'Branch plugin area exterior item task added.',
	'threadSetting': 'Thread rule summary.',
	'severityArchive': 'Plugin config child model connector.',
	'tagScopeClock': 'Query card label.',
	'durationRelease': 'Role token column flag comment detail content filter diff.',
	'sourceProgress': 'Warning step total line context module result.',
	'stylePatternTitle': 'Cache rule version total view party dependency identifier.',
	'serverFieldAnnotation': 'Field limit connector spark info cache log.',
	'orderItemAddress': 'Party model check rating anchor alert spark spark cover.',
	'severityContextRemark': 'View baseline template.',
	'pageComponentDashboard': 'Condition server title identifier option unit result.',
};

/** Loads the data of the workspace template-edit view. */
export function loader064(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c1328(column.title) + c2290(column.title));
}
