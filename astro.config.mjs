// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
    site: 'https://tauonmusicbox.rocks',
	integrations: [
		starlight({
			// Disable the built-in search (Pagefind) entirely.
			pagefind: false,
			// No "On this page" table of contents.
			tableOfContents: false,
			// Force dark theme, drop the theme selector, and swap the header's
			// social icons for plain word links.
			components: {
				SocialIcons: './src/components/SocialLinks.astro',
				ThemeSelect: './src/components/EmptyComponent.astro',
				ThemeProvider: './src/components/DarkThemeProvider.astro',
			},
			head: [
				{
					tag: 'link',
					attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
				},
				{
					tag: 'link',
					attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true },
				},
				{
					tag: 'link',
					attrs: {
						rel: 'stylesheet',
						href: 'https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600&family=Geist+Mono:wght@400;500&display=swap',
					},
				},
				// Link preview image; Starlight already sets twitter:card to summary_large_image.
				{ tag: 'meta', attrs: { property: 'og:image', content: 'https://tauonmusicbox.rocks/images/og-image.png' } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
				{ tag: 'meta', attrs: { property: 'og:image:alt', content: 'The Tauon logo above the player window, showing a playlist and an album gallery' } },
				{ tag: 'meta', attrs: { name: 'twitter:image', content: 'https://tauonmusicbox.rocks/images/og-image.png' } },
			],
			title: 'Tauon',
			logo: {
				dark: './src/assets/tauon.svg',
				light: './src/assets/tauon-light.svg',
				replacesTitle: true
			},
			customCss: ['./src/styles/custom.css'],
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/Taiko2k/Tauon' },
				{ icon: 'discord', label: 'Discord', href: 'https://discord.gg/v4EmhES' }
			],
			sidebar: [
					{
						label: 'Overview',
						items: [
							{ label: 'Getting Started', slug: 'manual/overview' },
							{ label: 'Installing', slug: 'manual/installing' },
							{ label: 'FAQ', slug: 'manual/faq' },
							{ label: 'iOS Companion App', slug: 'manual/tauon-for-ios' },
						],
					},
					{
						label: 'User Interface',
						items: [
							{ label: 'Main Window', slug: 'manual/interface' },
							{ label: 'Layouts', slug: 'manual/layouts' },
							{ label: 'Settings', slug: 'manual/settings' },
							{ label: 'Artist List', slug: 'manual/artist-list' },
							{ label: 'Gallery View', slug: 'manual/gallery' },
							{ label: 'Folder Navigator', slug: 'manual/folder-navigator' },
							{ label: 'Mini Mode', slug: 'manual/mini-mode' },
						],
					},
					{
						label: 'Features',
						items: [
							{ label: 'Search & Find', slug: 'manual/search' },
							{ label: 'Playlist Folders', slug: 'manual/playlist-folders' },
							{ label: 'Queue', slug: 'manual/queue' },
							{ label: 'Smart Playlists', slug: 'manual/generators' },
							{ label: 'Tag Editor', slug: 'manual/tag-editor' },
							{ label: 'Lyrics Display', slug: 'manual/lyrics' },
							{ label: 'Synced Lyrics Editor', slug: 'manual/lyrics-editor' },
							{ label: 'Milkdrop Visualisations', slug: 'manual/milkdrop' },
							{ label: 'Internet Radio', slug: 'manual/radio' },
							{ label: 'Scrobbling', slug: 'manual/scrobbling' },
							{ label: 'Playlist Export/Import', slug: 'manual/playlist-export' },
							{ label: 'Download Importing', slug: 'manual/download-importing' },
							{ label: 'Transcoding & Sync', slug: 'manual/transcoding' },
							{ label: 'Chromecast', slug: 'manual/chromecast' },
							{ label: 'Discord', slug: 'manual/discord' },
							{ label: 'Folder Management', slug: 'manual/folder-management' },
						],
					},
					{
						label: 'Network Sources',
						items: [
							{ label: 'Plex', slug: 'manual/network-sources' },
							{ label: 'Subsonic / Navidrome', link: '/manual/network-sources/#plex-and-subsonic-servers' },
							{ label: 'Jellyfin', slug: 'manual/jellyfin' },
						],
					},
				{
					label: 'Reference',
					items: [
						{ label: 'Tips & Tricks', slug: 'manual/tips-tricks' },
						{ label: 'Keyboard Shortcuts', slug: 'manual/keyboard-shortcuts' },
						{ label: 'Menu Functions', slug: 'manual/menu-functions' },
					    { label: 'Gamepad Mappings', slug: 'manual/gamepad-mappings' },
						{ label: 'Remote Control', slug: 'manual/remote-control' },
						{ label: 'Command-Line Options', slug: 'manual/command-line' },
						{ label: 'Themes', slug: 'manual/themes' },
						{ label: 'App Data & Playcounts', slug: 'manual/app-data' },
					],
				},
			],
		}),
	],
});
