import { defineConfig } from 'umi'

export default defineConfig({
	routes: [
		{
			path: '/',
			component: '@/pages/index',
		},
	],
	npmClient: 'npm',

	alias: {
		'@': '/src',
	},
	publicPath: '/huihui-zhang-portfolio/',
	base: '/huihui-zhang-portfolio/',
	define: {
		'process.env.NODE_ENV': process.env.NODE_ENV || 'development',
	},
})
