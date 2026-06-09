import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
	plugins: [react()],
	base: '/myRepo_1/',

	css: {
		lightningcss: {
			errorRecovery: true,
		},
	},
})
