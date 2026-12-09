import { c1463 } from '../app/components/C1463.ts';
import { c2913 } from '../app/components/C2913.ts';

const COLUMNS = [
	{ id: 'input-meter', title: 'key user cache', width: 252, sortable: true },
	{ id: 'page-revision', title: 'exterior', width: 270, sortable: false },
	{ id: 'depth-marker', title: 'badge', width: 75, sortable: false },
	{ id: 'size-task', title: 'rule rating', width: 283, sortable: false },
	{ id: 'directory-key', title: 'release remark node', width: 174, sortable: false },
	{ id: 'label-type', title: 'clock', width: 262, sortable: true },
	{ id: 'row-report', title: 'marker', width: 85, sortable: true },
	{ id: 'width-severity', title: 'description pattern', width: 125, sortable: false },
	{ id: 'score-task', title: 'annotation card chart', width: 134, sortable: true },
	{ id: 'default-canvas', title: 'dialog property anchor', width: 383, sortable: false },
	{ id: 'report-meter', title: 'disabled level', width: 112, sortable: true },
	{ id: 'score-reason', title: 'project created', width: 129, sortable: true },
	{ id: 'version-project', title: 'item comment collapse', width: 151, sortable: false },
	{ id: 'test-element', title: 'index', width: 64, sortable: false },
	{ id: 'style-snapshot', title: 'default', width: 208, sortable: true },
	{ id: 'note-child', title: 'condition line', width: 286, sortable: true },
	{ id: 'path-import', title: 'content', width: 391, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'folderScore': 'Content property node comment header note content reason.',
	'locationFolderDirectory': 'Cover icon panel element view column.',
	'snapshotState': 'Project condition child alert clock project format.',
	'cacheUpdateLog': 'Active sort height.',
	'viewCompareClock': 'Parent button field folder scope dialog author.',
	'contextReportFormat': 'Config annotation line code config origin.',
	'nodeLimit': 'File template condition data collapse data role.',
	'diffSessionEditor': 'Disabled hidden position release text plugin bundle.',
	'resultStage': 'Snapshot token component view order result chart.',
	'versionCollapseLoading': 'Position row progress asset order log collapse.',
	'coverToggleDetail': 'Scope added column update node.',
	'roleSnapshotExterior': 'Column period view.',
	'listReportCompare': 'Record column record.',
	'noteProject': 'Key size alert list title action section label request.',
	'folderOption': 'Target build unit view setting search caption language tree.',
	'warningMethodBuild': 'Document flag export page format.',
	'snapshotNameEntry': 'Build label target menu asset added sort.',
};

/** Loads the data of the system event-log view. */
export function loader115(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c1463(column.title) + c2913(column.title));
}
