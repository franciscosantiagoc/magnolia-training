import CreateLightModulePlugin from '@magnolia/cli-create-light-module-plugin';
import CreateComponentPlugin from '@magnolia/cli-create-component-plugin';
import CreatePagePlugin from '@magnolia/cli-create-page-plugin';
import CreateContentTypePlugin from '@magnolia/cli-create-content-type-plugin';
import CreateRestEndpointPlugin from '@magnolia/cli-create-rest-endpoint-plugin';
export default {
	lightModulesPath: './light-modules',
	analytics: {
		enabled: true,
		// Set to false to turn off analytics
		uuid: 'bb4f5719-23b6-45d4-81b1-a7a83e49b5d1',
	},
	lightModulesRoot: './light-modules',
	// carpeta donde quieres que CLI genere los LMs
	lightModule: 'vassnolia',
	// módulo por defecto
	plugins: [
		new CreateLightModulePlugin({}),
		new CreateComponentPlugin({
			prototype: 'basic',
			framework: '@magnolia/cli-freemarker-prototypes',
		}),
		new CreatePagePlugin({
			framework: '@magnolia/cli-freemarker-prototypes',
		}),
		new CreateContentTypePlugin(),
		new CreateRestEndpointPlugin(),
	],
};
