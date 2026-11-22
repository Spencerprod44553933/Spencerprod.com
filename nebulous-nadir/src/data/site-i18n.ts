/** Site-wide UI copy (EN/ES). Pages import slices as needed. */
export const layoutI18n = {
	defaultDescription: {
		en: 'Portfolio — cyber, music, record opinions, sports writing, and photography.',
		es: 'Portafolio — ciber, música, opiniones sobre discos, deportes y fotografía.',
	},
} as const;

export const homeI18n = {
	description: {
		en: 'Many things. One site — cyber projects, original music, sports rants, photography, and opinions.',
		es: 'Muchas cosas. Un solo sitio — proyectos ciber, música propia, deportes, fotografía y opiniones.',
	},
	heroTitle: {
		en: 'Many things. One site',
		es: 'Muchas cosas. Un solo sitio',
	},
	heroLede: {
		en: 'Cyber projects, original music, sports rants, photography, and opinions I’ll stand behind.',
		es: 'Proyectos ciber, música original, deportes, fotografía y opiniones de las que no me bajo.',
	},
	cards: [
		{
			title: { en: 'Cyber', es: 'Cyber' },
			body: {
				en: 'Here’s what I’ve been breaking and building.',
				es: 'Lo que he roto y lo que he construido.',
			},
		},
		{
			title: { en: 'My Music', es: 'Mi música' },
			body: {
				en: 'Songs I made in my bedroom at weird hours.',
				es: 'Canciones que hice en mi cuarto a horas raras.',
			},
		},
		{
			title: { en: 'Music blog', es: 'Blog de música' },
			body: {
				en: 'Hot takes. Correct takes. Mine.',
				es: 'Opiniones fuertes. Correctas. Mías.',
			},
		},
		{
			title: { en: 'Sports blog', es: 'Blog deportivo' },
			body: {
				en: 'Fully convinced. Occasionally wrong.',
				es: 'Totalmente convencido. A veces equivocado.',
			},
		},
		{
			title: { en: 'Photography', es: 'Fotografía' },
			body: {
				en: 'The world as I catch it.',
				es: 'El mundo como lo capturo.',
			},
		},
	],
} as const;

export const cyberI18n = {
	description: {
		en: 'Here’s what I’ve been breaking and building. — Spencerprod.',
		es: 'Lo que he roto y lo que he construido. — Spencerprod.',
	},
	eyebrow: { en: 'Cyber', es: 'Cyber' },
	h1: { en: 'Cyber', es: 'Cyber' },
	lede: {
		en: 'Here’s what I’ve been breaking and building.',
		es: 'Lo que he roto y lo que he construido.',
	},
	featuredWork: { en: 'Featured work', es: 'Trabajo destacado' },
	readWriteup: { en: 'Read the full write-up →', es: 'Leer el artículo completo →' },
	backToCyber: { en: '← Back to Cyber', es: '← Volver a Cyber' },
	englishOnly: {
		en: 'This write-up is only available in English.',
		es: 'Este artículo solo está disponible en inglés.',
	},
	cards: [
		{
			slug: 'pi-hole',
			pills: [{ en: 'Homelab', es: 'Homelab' }, { en: 'DNS', es: 'DNS' }, { en: 'Raspberry Pi', es: 'Raspberry Pi' }],
			title: {
				en: 'Network-wide ad & tracker blocking with Pi-hole',
				es: 'Bloqueo de anuncios y rastreadores en toda la red con Pi-hole',
			},
			body: {
				en: 'Turned a Raspberry Pi into a DNS sinkhole that filters ads, trackers, and known malicious domains for every device on the network, including smart TVs and consoles that can’t run blockers. Covers static IPs and MAC randomization, the WAN vs. DHCP DNS trap, extending filtering to a travel router on a separate subnet, an ESP32 screen showing live query and block counts, and an old EliteDesk turned into an SMB file server (debugging error 1326 vs. error 5: authentication vs. authorization).',
				es: 'Convertí una Raspberry Pi en un sumidero DNS que filtra anuncios, rastreadores y dominios maliciosos para todos los dispositivos de la red, incluso smart TVs y consolas que no pueden usar bloqueadores. Incluye IP estática y MAC aleatoria, la trampa del DNS WAN vs. DHCP, llevar el filtrado a un router de viaje en otra subred, una pantalla ESP32 con consultas y bloqueos en vivo, y un EliteDesk viejo convertido en servidor de archivos SMB (depurando el error 1326 vs. el error 5: autenticación vs. autorización).',
			},
		},
		{
			slug: 'home-server',
			pills: [{ en: 'Homelab', es: 'Homelab' }, { en: 'Docker', es: 'Docker' }, { en: 'Zero Trust', es: 'Zero Trust' }],
			title: {
				en: 'Self-hosted home server: Docker, Cloudflare Tunnel & Tailscale',
				es: 'Servidor casero autoalojado: Docker, Cloudflare Tunnel y Tailscale',
			},
			body: {
				en: 'Ten-plus services (Jellyfin, Navidrome, Immich, Kavita, Audiobookshelf, Papra and more) defined in Docker Compose on a spare EliteDesk. Port forwarding failed behind double NAT on a router I don’t control, so public apps go out through an outbound Cloudflare Tunnel with no open ports and no published home IP, while admin panels stay reachable only over a Tailscale (WireGuard) mesh. Uptime Kuma watches everything and alerts me on Signal.',
				es: 'Más de diez servicios (Jellyfin, Navidrome, Immich, Kavita, Audiobookshelf, Papra y más) definidos con Docker Compose en un EliteDesk de sobra. El reenvío de puertos falló por doble NAT en un router que no controlo, así que las apps públicas salen por un Cloudflare Tunnel saliente sin puertos abiertos ni IP de casa publicada, y los paneles de administración solo se alcanzan por una malla Tailscale (WireGuard). Uptime Kuma lo vigila todo y me avisa por Signal.',
			},
		},
	],
	stackTitle: { en: 'Stack & focus', es: 'Stack y enfoque' },
	stackItems: [
		{ en: 'DNS filtering and network visibility (Pi-hole)', es: 'Filtrado DNS y visibilidad de red (Pi-hole)' },
		{ en: 'Docker Compose, Linux, and PowerShell', es: 'Docker Compose, Linux y PowerShell' },
		{ en: 'Zero-trust access: Cloudflare Tunnel and Tailscale/WireGuard', es: 'Acceso zero trust: Cloudflare Tunnel y Tailscale/WireGuard' },
		{ en: 'Least privilege, secret hygiene, and monitoring', es: 'Mínimo privilegio, manejo de secretos y monitoreo' },
	],
} as const;

export const musicI18n = {
	description: {
		en: 'Songs I made in my bedroom at weird hours. — Spencerprod.',
		es: 'Canciones que hice en mi cuarto a horas raras. — Spencerprod.',
	},
	eyebrow: { en: 'My Music', es: 'Mi música' },
	h1: { en: 'My Music', es: 'Mi música' },
	lede: {
		en: 'Songs I made in my bedroom at weird hours.',
		es: 'Canciones que hice en mi cuarto a horas raras.',
	},
	tracksLabel: { en: 'tracks', es: 'temas' },
	metaCombined: {
		en: (source: string, dateStr: string) =>
			`Combined from YouTube and SoundCloud. Data from build (${source}); refreshed ${dateStr} (UTC).`,
		es: (source: string, dateStr: string) =>
			`Combinado de YouTube y SoundCloud. Datos de la compilación (${source}); actualizado ${dateStr} (UTC).`,
	},
	sortAria: { en: 'Sort order', es: 'Orden' },
	orderLabel: { en: 'Order:', es: 'Orden:' },
	oldestFirst: { en: 'Oldest first', es: 'Más antiguos primero' },
	newestFirst: { en: 'Newest first', es: 'Más recientes primero' },
	youtubeCta: { en: 'Spencer Prod on YouTube', es: 'Spencer Prod en YouTube' },
	soundcloudHeading: { en: 'SoundCloud profiles', es: 'Perfiles de SoundCloud' },
	soundcloudIntro: {
		en: 'Additional releases across these accounts (included in the list above when API keys are set at build time):',
		es: 'Más lanzamientos en estas cuentas (incluidos arriba cuando hay claves de API en tiempo de compilación):',
	},
	allReleases: { en: 'All releases', es: 'Todos los lanzamientos' },
	feedNoteHtml: {
		en: '<strong>Play here</strong> expands an inline player (loads third-party embed). <strong>Open</strong> goes to YouTube or SoundCloud. Builds merge public YouTube + SoundCloud data without API keys (see <code>scripts/fetch-music.mjs</code>). Optional <code>YOUTUBE_API_KEY</code> / <code>SOUNDCLOUD_CLIENT_ID</code> in Actions or <code>.env</code> use the official APIs instead — <code>nebulous-nadir/.env.example</code>.',
		es: '<strong>Reproducir aquí</strong> abre un reproductor incrustado (carga embed de terceros). <strong>Abrir</strong> va a YouTube o SoundCloud. La compilación fusiona datos públicos sin claves (ver <code>scripts/fetch-music.mjs</code>). Opcional: <code>YOUTUBE_API_KEY</code> / <code>SOUNDCLOUD_CLIENT_ID</code> en Actions o <code>.env</code> para las APIs oficiales — <code>nebulous-nadir/.env.example</code>.',
	},
	openYoutube: { en: 'Open on YouTube →', es: 'Abrir en YouTube →' },
	openSoundcloud: { en: 'Open on SoundCloud →', es: 'Abrir en SoundCloud →' },
	playHere: { en: 'Play here', es: 'Reproducir aquí' },
	footerBefore: { en: 'For record opinions and hot takes — ', es: 'Para opiniones de discos y takes fuertes — ' },
	footerLink: { en: 'Music blog', es: 'Blog de música' },
} as const;

export const sportsBlogI18n = {
	description: {
		en: 'Fully convinced. Occasionally wrong. — Spencerprod.',
		es: 'Totalmente convencido. A veces equivocado. — Spencerprod.',
	},
	eyebrow: { en: 'Sports blog', es: 'Blog deportivo' },
	h1: { en: 'Sports blog', es: 'Blog deportivo' },
	lede: {
		en: 'Fully convinced. Occasionally wrong.',
		es: 'Totalmente convencido. A veces equivocado.',
	},
	teamsHeading: { en: 'Teams & clubs', es: 'Equipos y clubes' },
	logoNoteHtml: {
		en: 'Most marks are from <a href="https://commons.wikimedia.org/">Wikimedia Commons</a> (free-licensed media). The Ferrari mark is from <a href="https://simpleicons.org/">Simple Icons</a> (CC0). Club América and AS Roma use simple color placeholders here—replace with official crests if you have rights to use them.',
		es: 'La mayoría de marcas vienen de <a href="https://commons.wikimedia.org/">Wikimedia Commons</a> (medios con licencia libre). Ferrari es de <a href="https://simpleicons.org/">Simple Icons</a> (CC0). Club América y AS Roma usan marcadores de color simples: sustitúyelos por escudos oficiales si tienes derechos.',
	},
	calloutHtml: {
		en: '<strong>Placeholder posts.</strong> In Astro you can use a <code>content</code> collection so each article is its own file under <code>src/content/blog/</code>.',
		es: '<strong>Entradas de ejemplo.</strong> En Astro puedes usar una colección <code>content</code> para que cada artículo sea su propio archivo en <code>src/content/blog/</code>.',
	},
	samplePostsAria: { en: 'Sample posts', es: 'Entradas de ejemplo' },
	posts: [
		{
			meta: { en: 'March 15, 2026 · Game recap', es: '15 mar 2026 · Crónica del partido' },
			title: { en: 'What changed after halftime', es: 'Qué cambió tras el descanso' },
			body: {
				en: 'Sample lede: tempo, adjustments, and one player who shifted the floor. Your real post would open with a hook and 2–3 paragraphs.',
				es: 'Ejemplo: ritmo, ajustes y un jugador que movió el partido. Tu post real empezaría con un gancho y 2–3 párrafos.',
			},
		},
		{
			meta: { en: 'March 8, 2026 · Opinion', es: '8 mar 2026 · Opinión' },
			title: { en: 'Stats I actually trust this season', es: 'Estadísticas en las que sí confío esta temporada' },
			body: {
				en: 'Placeholder for a longer essay—define your terms, link to sources, and end with a clear takeaway for readers.',
				es: 'Espacio para un ensayo largo: define términos, enlaza fuentes y cierra con una conclusión clara.',
			},
		},
		{
			meta: { en: 'February 28, 2026 · Notebook', es: '28 feb 2026 · Cuaderno' },
			title: { en: 'Injury report and lineup guess', es: 'Lesiones y posible alineación' },
			body: {
				en: 'Example of a quick notebook-style update you might publish the morning of a game.',
				es: 'Ejemplo de actualización rápida estilo cuaderno para la mañana de un partido.',
			},
		},
	],
} as const;

export const photographyI18n = {
	description: {
		en: 'The world as I catch it. — Spencerprod.',
		es: 'El mundo como lo capturo. — Spencerprod.',
	},
	eyebrow: { en: 'Photography', es: 'Fotografía' },
	h1: { en: 'Photography', es: 'Fotografía' },
	lede: {
		en: 'The world as I catch it.',
		es: 'El mundo como lo capturo.',
	},
	calloutHtml: {
		en: '<strong>Placeholder grid.</strong> Put files in <code>src/assets/photos/</code> (or similar), then map over them or hand-place each shot with alt text.',
		es: '<strong>Cuadrícula de ejemplo.</strong> Pon archivos en <code>src/assets/photos/</code> (o similar), recórrelos o coloca cada foto a mano con texto alternativo.',
	},
	selectedWork: { en: 'Selected work', es: 'Selección' },
	captions: [
		{ en: 'Street — morning light', es: 'Calle — luz de mañana' },
		{ en: 'Portrait study', es: 'Estudio de retrato' },
		{ en: 'Landscape, 35mm', es: 'Paisaje, 35 mm' },
		{ en: 'Event / crowd', es: 'Evento / multitud' },
		{ en: 'Still life', es: 'Bodegón' },
		{ en: 'Night exposure', es: 'Exposición nocturna' },
	],
} as const;

export const langToggleI18n = {
	groupAria: { en: 'Language', es: 'Idioma' },
} as const;
