// Generated from workflow.yaml by `codemod workflow upgrade`.
import {parse} from 'codemod/ast-grep';
import {forEachFile, step} from 'codemod/workflow';
import type {WorkflowContext} from 'codemod/workflow';
import transform from './scripts/codemod.ts';

type Params = Record<string, string>;
type JssgResult = string | {edit?: unknown; data?: unknown} | null | void;

export default async function main({params, target}: WorkflowContext<Params>) {
	// Migrate crypto-random-string v6
	await step(
		'Replace the removed async import with the default sync import',
		forEachFile(
			{
				include: ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
				exclude: ['**/node_modules/**', '**/dist/**', '**/build/**'],
				language: 'tsx',
				semanticAnalysis: 'file',
			},
			async file => {
				const result = (await transform(parse(file), {
					params,
					language: 'tsx',
					targetDir: target,
				})) as JssgResult;
				if (typeof result === 'string') return file.write(result);
				if (typeof result?.edit === 'string') file.write(result.edit);
				return result?.data;
			},
		),
	);
}
