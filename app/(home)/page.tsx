import Link from 'next/link';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Code, ExternalLink, Mic, Palette, Play, Plug, Sparkles } from 'lucide-react';
import { InstallPathChooser } from '@/components/install-path-chooser';
import { CardSlideshow, type CardSlide } from '@/components/card-slideshow';
import { TextLink } from '@/components/text-link';
import { LightboxImage } from '@/components/lightbox';
import { LiveSceneEmbed, type EmbedScene } from '@/components/live-scene-embed';
import { CompareGallery, type ComparePhoto } from '@/components/compare-gallery';
import { links } from '@/lib/shared';

// "What can you do with it?", under the hero. Each card's pictures rotate: a photo or a scene's
// screenshot (`fit: 'contain'` shows a screen whole), or a placeholder that says what should be
// pictured there. Swap a placeholder for `{ src, alt, label }` once the picture exists.
const useCases: {
  title: string;
  body: React.ReactNode;
  slides: CardSlide[];
  link?: { label: string; href: string };
}[] = [
  {
    title: 'Picture frames',
    body: (
      <>
        Photos and art on color e-ink that looks like a print, from a 4&quot; desk frame to Samsung&apos;s
        31.5&quot; <TextLink href="/devices/samsung-em32dx">EM32DX</TextLink>. Albums come from{' '}
        <TextLink href="/guide/photos">Photos</TextLink>, Immich or Google Photos, each picture fitted to the
        panel&apos;s inks. On a battery, an ESP32 sleeps between pictures.
      </>
    ),
    slides: [
      {
        src: '/images/photos/frame-13in3-spectra6.jpg',
        alt: '13.3 inch Spectra 6 color e-ink panel in a 3D-printed rosewood frame',
        label: '13.3" Spectra 6 in a printed frame',
      },
      {
        src: '/images/photos/IMG_5975.jpg',
        alt: 'Two e-ink frames with 3D-printed kickstands',
        label: '7.3" and 13.3" with printed kickstands',
      },
      {
        placeholder: 'The 31.5" Samsung EM32DX on a wall, showing a painting or a photo, driven by an ESP32-S3 in its USB port',
        label: '31.5" Samsung EM32DX',
      },
      {
        src: '/images/photos/IMG_6001.jpg',
        alt: 'A wooden e-ink picture frame on a desk, showing a photo of a mountain lake framed by a tree trunk',
        label: 'In a wooden frame',
      },
      {
        placeholder: 'A small frame (4" to 7.3", like a reTerminal E1002 or an Inky Impression) next to a big one, to show the sizes',
        label: 'Small and large',
      },
      {
        src: '/images/photos/frame-13in3-printing-clip.jpg',
        video: '/videos/frame-13in3-printing.mp4',
        alt: 'The 13.3 inch frame being 3D printed in rosewood PLA on a Prusa XL',
        label: 'Printing a frame from the Case Maker',
      },
    ],
    link: { label: 'Photos guide', href: '/guide/photos' },
  },
  {
    title: 'Calendars and dashboards',
    body: (
      <>
        Rich screens that stay easy to read: a month of the family calendar, a whole page of weather, your
        Garmin day, a remote for Home Assistant or Homey. Over 150 scenes wait in the store, each yours to
        change.
      </>
    ),
    slides: [
      { src: '/images/scenes/samples/calendar-month.jpg', alt: 'The Calendar scene: a month of events in color', label: 'Calendar', fit: 'contain' },
      { src: '/images/scenes/samples/mega-weather.jpg', alt: 'The Mega weather scene: now, 48 hours, ten days, the sun, moon, wind and air', label: 'Mega weather', fit: 'contain' },
      { src: '/images/scenes/samples/garmin.jpg', alt: 'The Garmin scene: Body Battery, steps, sleep and stress from Garmin Connect', label: 'Garmin', fit: 'contain' },
      { src: '/images/scenes/samples/home-assistant-remote.jpg', alt: 'The Home Assistant remote: lights, heating, music and sensors as cards', label: 'Home Assistant', fit: 'contain' },
      { src: '/images/scenes/samples/homey-remote.jpg', alt: 'The Homey remote: lights, thermostat and blinds as cards', label: 'Homey', fit: 'contain' },
      { placeholder: 'One of these dashboards (Calendar or Mega weather) on a real frame on a wall', label: 'On the wall' },
    ],
    link: { label: 'Browse the scene store', href: links.sceneStore },
  },
  {
    title: 'Apps you can touch',
    body: (
      <>
        Forms, lists, sliders and terminals that answer a tap in under a tenth of a second on an LCD. Type on the
        screen&apos;s keyboard, turn a knob, press the keys, or connect a keyboard and mouse (Bluetooth, or USB
        on a Pi). Write your own app in JSX, or ask the AI for one.
      </>
    ),
    slides: [
      {
        src: '/images/photos/sensecap-form-showcase.jpg',
        video: '/videos/sensecap-form-showcase.mp4',
        alt: 'Scrolling the Form showcase scene on a Seeed SenseCAP Indicator, picking a city, then dragging a slider',
        label: 'Form showcase on a SenseCAP Indicator',
      },
      {
        src: '/images/photos/sticky-todo.jpg',
        video: '/videos/sticky-todo.mp4',
        alt: 'Typing a new item into a to-do list on the reTerminal Sticky with its on-screen keyboard',
        label: 'To-do on a reTerminal Sticky',
      },
      { src: '/images/scenes/samples/terminal-app.jpg', alt: "The Terminal scene: the frame's console commands on its screen", label: 'Terminal', fit: 'contain' },
      { src: '/images/scenes/samples/kitchen-sink.jpg', alt: 'The Kitchen sink scene: switches, a slider and a counter', label: 'Kitchen sink', fit: 'contain' },
      { src: '/images/scenes/samples/code-editor.jpg', alt: "The Code editor scene: a scene's files in a VS Code style workbench", label: 'Code editor', fit: 'contain' },
      { placeholder: 'A keyboard and mouse driving a frame: the Code editor or the Terminal on a Pi or a Sticky', label: 'Keyboard and mouse' },
    ],
    link: { label: 'JSX interfaces guide', href: '/guide/apps#jsx-uis' },
  },
  {
    title: 'Handhelds',
    body: (
      <>
        Pocket boards with keys, touch, a battery and sensors, like the{' '}
        <TextLink href="/devices/seeed-reterminal-sticky">reTerminal Sticky</TextLink>, the{' '}
        <TextLink href="/devices/xteink-x4-pro">XTEINK X4 Pro</TextLink> and the{' '}
        <TextLink href="/devices/espressif-esp-mosaico">ESP-Mosaico</TextLink>, running real apps: ePub and PDF
        readers with free books from Project Gutenberg, the tado° thermostat, a marble maze you tilt, or the AI
        when you hold a key and talk.
      </>
    ),
    slides: [
      {
        src: '/images/devices/seeed-reterminal-sticky.jpg',
        alt: 'A hand holding the Seeed reTerminal Sticky, listening for a voice request',
        label: 'reTerminal Sticky',
        position: '60% 50%',
      },
      { src: '/images/scenes/samples/books.jpg', alt: 'A page of Pride and Prejudice in the Books scene, with a passage highlighted', label: 'Books, an ePub reader', fit: 'contain' },
      { src: '/images/scenes/samples/tado-thermostat.jpg', alt: 'The tado° thermostat scene: a dial with the room temperature and its target', label: 'tado° thermostat', fit: 'contain' },
      { src: '/images/scenes/samples/pdf-viewer.jpg', alt: 'The PDF viewer scene showing a magazine page', label: 'PDF viewer', fit: 'contain' },
      { placeholder: 'The XTEINK X4 Pro in a hand, reading a book in Books', label: 'XTEINK X4 Pro' },
      { placeholder: "The ESP-Mosaico's 2.16\" AMOLED in a hand, showing the tado° thermostat or a game", label: 'ESP-Mosaico' },
    ],
    link: { label: 'ESP32 guide', href: '/guide/esp32' },
  },
  {
    title: 'Video',
    body: (
      <>
        On a Raspberry Pi or another Linux machine (not an ESP32), a frame plays video: a folder of clips on a
        loop, your Plex or Jellyfin library like a living room app, a wall of cameras, old films. On{' '}
        <TextLink href="/devices/framebuffer-hdmi">HDMI</TextLink> it draws up to 60 frames a second.
      </>
    ),
    slides: [
      { src: '/images/scenes/samples/video-player.jpg', alt: 'The Video player scene playing a fractal video, with its controls', label: 'Video player', fit: 'contain' },
      { src: '/images/scenes/samples/plex.jpg', alt: "The Plex scene: continue watching and recently added from a Plex server", label: 'Plex', fit: 'contain' },
      { src: '/images/scenes/samples/jellyfin.jpg', alt: 'The Jellyfin scene: continue watching and next up from a Jellyfin server', label: 'Jellyfin', fit: 'contain' },
      { src: '/images/scenes/samples/camera-wall.jpg', alt: 'The Camera wall scene: four video feeds side by side', label: 'Camera wall', fit: 'contain' },
      {
        src: '/images/photos/hdmi-framebuffer.jpg',
        alt: 'A portable HDMI monitor showing the FrameOS welcome screen from a Raspberry Pi',
        label: 'A Pi Zero 2 W on a 1080p monitor',
      },
      { placeholder: 'A TV or monitor on a wall playing a film from Plex or Jellyfin through a Pi', label: 'On a TV' },
    ],
    link: { label: 'Video guide', href: '/guide/scenes#video' },
  },
  {
    title: 'Music',
    body: (
      <>
        Control what plays: Spotify on any of your speakers, or the media players in Home Assistant. On a Pi
        with a speaker the frame plays too: internet radio from tens of thousands of stations, and your own
        MP3, FLAC and playlists in a late-90s style player.
      </>
    ),
    slides: [
      { src: '/images/scenes/samples/spotify-remote.jpg', alt: "The Spotify remote: the track playing, its cover and the controls", label: 'Spotify remote', fit: 'contain' },
      { src: '/images/scenes/samples/internet-radio.jpg', alt: 'The Internet radio scene playing a jazz station, with its levels', label: 'Internet radio', fit: 'contain' },
      { src: '/images/scenes/samples/mixtape.jpg', alt: 'The Mixtape scene: a skinned music player with an equalizer and a playlist', label: 'Mixtape', fit: 'contain' },
      { placeholder: 'A frame next to a speaker in the kitchen, showing the Spotify remote or the Internet radio', label: 'By the speaker' },
    ],
  },
  {
    title: 'A full desktop',
    body: (
      <>
        Windows 98, macOS, BeOS, NeXTSTEP, OS/2 Warp or Omarchy around your scenes, each scene in a window of
        its own. On a Pi, on an ESP32&apos;s touch screen, or{' '}
        <TextLink href={links.playground}>in your browser</TextLink>, with a mouse and keyboard where you have
        them.
      </>
    ),
    slides: [
      { src: '/images/scenes/samples/windows-98.jpg', alt: 'The Windows 98 desktop with three scenes in windows and a taskbar', label: 'Windows 98', fit: 'contain' },
      { src: '/images/scenes/samples/macos.jpg', alt: 'The macOS desktop with a clock scene and a Dock', label: 'macOS', fit: 'contain' },
      { src: '/images/scenes/samples/omarchy.jpg', alt: 'The Omarchy desktop with scenes tiled side by side', label: 'Omarchy', fit: 'contain' },
      { placeholder: 'A desktop on a real screen, a touch LCD or an HDMI monitor, with a keyboard and mouse', label: 'On a real screen' },
    ],
    link: { label: 'Desktops guide', href: '/guide/scenes#windows' },
  },
  {
    title: 'Shops and signage',
    body: (
      <>
        Menus, prices, opening hours and offers, switched by a schedule that runs on the frame itself. Battery
        e-paper hangs where there&apos;s no cable, HDMI screens play video, and Samsung&apos;s 32&quot; EMDX
        displays work without a VXT subscription.
      </>
    ),
    slides: [
      { placeholder: 'A menu or a price board in a café, on e-paper', label: 'Café menu' },
      { placeholder: 'The Samsung EM32DX in a shop window, showing an offer', label: 'Shop window' },
      { placeholder: 'Opening hours or a notice on a small battery frame by a door', label: 'By the door' },
    ],
    link: { label: 'Samsung EMDX guide', href: '/devices/samsung-emdx' },
  },
  {
    title: 'Fleets',
    body: (
      <>
        Manage many frames from FrameOS Cloud or your own backend: push scenes, set schedules, update every
        frame&apos;s firmware with one click, and follow each one&apos;s progress, logs and battery. Script it
        with the API, or let an AI agent do it over MCP.
      </>
    ),
    slides: [
      { placeholder: "FrameOS Cloud's Frames page: many frames with their previews, progress and battery", label: 'The frames page' },
      { placeholder: 'A firmware update going out to every frame with Update all', label: 'Update all' },
      { placeholder: 'An AI agent, like Claude Code, managing frames over the MCP server', label: 'MCP' },
    ],
    link: { label: 'FrameOS Cloud guide', href: '/guide/cloud' },
  },
];

// The two halves of "Static or real time". Each thumbnail is the scene's
// store screenshot and links to its page there: `${links.sceneStore}/s/${slug}`.
type SceneThumb = { name: string; src: string; alt: string; slug: string };
const sceneHalves: { title: string; blurb: React.ReactNode; scenes: SceneThumb[] }[] = [
  {
    title: 'Static',
    blurb:
      'Photos, calendars, weather and art for e-ink. A scene renders on a schedule or at the press of a button, and an ESP32 deep-sleeps on its battery in between.',
    scenes: [
      { name: 'Calendar', src: '/images/scenes/samples/calendar.jpg', alt: 'Calendar scene showing a month of events', slug: 'calendar' },
      { name: 'Immich', src: '/images/scenes/samples/immich.jpg', alt: 'Immich scene showing a photo of clouds at sunrise', slug: 'immich' },
      { name: 'Weather', src: '/images/scenes/samples/weather.jpg', alt: 'Weather scene with current conditions and an hourly forecast', slug: 'weather' },
      { name: 'Low Poly Animals', src: '/images/scenes/samples/low-poly-animals.jpg', alt: 'Low Poly Animals scene: a parrot in low-poly art', slug: 'low-poly-animals' },
    ],
  },
  {
    title: 'Real time',
    blurb: (
      <>
        Dashboards, lists and controls for touch screens. Tuned for the ESP32, where a tap answers in under a
        tenth of a second and the <TextLink href={`${links.sceneStore}/s/dvd-logo-bounce`}>DVD logo</TextLink>{' '}
        runs at about 29 fps. Everything&apos;s even smoother on a Raspberry Pi.
      </>
    ),
    scenes: [
      { name: 'Home', src: '/images/scenes/samples/home.jpg', alt: 'Home scene with toggles for the lights, heating and front door', slug: 'home' },
      { name: 'To-do', src: '/images/scenes/samples/to-do.jpg', alt: 'To-do scene with a checklist for today', slug: 'to-do' },
      { name: 'Kitchen sink', src: '/images/scenes/samples/kitchen-sink.jpg', alt: 'Kitchen sink scene with toggles, a brightness slider and a counter', slug: 'kitchen-sink' },
      { name: 'Form showcase', src: '/images/scenes/samples/form-showcase.jpg', alt: 'Form showcase scene with text fields, a number stepper and choice buttons', slug: 'form-showcase' },
    ],
  },
];

// Rendered by the Assets panel's Set colors editor for an 800x480 Spectra 6
// panel: the photo as the panel dithers it with no adjustments, and after the
// frame's automatic fit. e2e/frontend-visual in the main repo has the recipe.
const calibrationPhotos: ComparePhoto[] = [
  { id: 'hoverfly', label: 'Hoverfly', alt: 'A hoverfly in front of a purple flower, from Wikimedia Commons', before: '/images/guide/dither/hoverfly-none.png', after: '/images/guide/dither/hoverfly-auto.png' },
  { id: 'river', label: 'River', alt: 'Willows over a misty river at sunrise', before: '/images/guide/dither/river-none.png', after: '/images/guide/dither/river-auto.png' },
  { id: 'sunset', label: 'Sunset', alt: 'Pine trees in front of a mountain at sunset', before: '/images/guide/dither/sunset-none.png', after: '/images/guide/dither/sunset-auto.png' },
  { id: 'toucan', label: 'Toucan', alt: 'A cartoon toucan from the Cuteness Overload scene', before: '/images/guide/dither/toucan-none.png', after: '/images/guide/dither/toucan-auto.png' },
];

// The scenes the JSX section's buttons open, live in the store's editor (its
// embed mode) or as screenshots of it: public/images/editor/jsx/<slug>-<theme>.png,
// taken at the frame's size, scrolled to each scene's JSX.
const jsxDevices = {
  lcd: { key: 'sensecap-indicator', name: 'SenseCAP Indicator', href: '/devices/seeed-sensecap-indicator' },
  paper: { key: 'reterminal-e1002', name: 'reTerminal E1002 (Spectra 6)', href: '/devices/seeed-reterminal-e1002' },
};
const jsxSceneList: { slug: string; label: string; device: keyof typeof jsxDevices; blurb: string }[] = [
  { slug: 'kitchen-sink', label: 'Kitchen sink', device: 'lcd', blurb: 'switches, a slider you drag, a form with a keyboard on the screen, a paint canvas and Lights Out - six touch pages in one file' },
  { slug: 'flights-above-me', label: 'Flights', device: 'paper', blurb: 'the planes over a map of your area, from OpenSky' },
  { slug: 'colors', label: 'Colors', device: 'lcd', blurb: 'the Tailwind palette to tap through' },
  { slug: 'map', label: 'Map', device: 'lcd', blurb: 'OpenStreetMap drawn on the chip, to drag and pinch' },
  { slug: 'home', label: 'Home', device: 'lcd', blurb: 'a smart home panel to tap through' },
  { slug: 'weather-demo', label: 'Weather', device: 'lcd', blurb: 'a week of made-up weather - tap a day for its details' },
  { slug: 'gallery', label: 'Gallery', device: 'lcd', blurb: 'full-screen pictures from the FrameOS gallery - swipe for the next one or pick a category' },
  { slug: 'dvd-logo-bounce', label: 'DVD', device: 'lcd', blurb: 'the bouncing logo, an <svg> in JSX drawn about 30 times a second' },
  { slug: 'rainbow-clock', label: 'Rainbow clock', device: 'paper', blurb: 'an SVG clock written in JSX, dithered to the panel\'s six inks' },
];
const jsxScenes: EmbedScene[] = jsxSceneList.map(({ slug, label, device, blurb }) => {
  const d = jsxDevices[device];
  const href = `${links.sceneStore}/s/${slug}`;
  const poster = (theme: 'light' | 'dark') => ({
    src: `/images/editor/jsx/${slug}-${theme}.png`,
    alt: `The FrameOS scene editor${theme === 'dark' ? ' in dark mode' : ''} with the ${label} scene's app.tsx beside its live preview as a ${d.name}`,
    width: 2204,
    height: 1470,
  });
  const onDevice = (
    <>
      <TextLink href={d.href}>{d.name}</TextLink>{' '}
      inside the ESP32&apos;s 8&nbsp;MB of memory
    </>
  );
  return {
    key: slug,
    label,
    src: `${href}?embed=1&file=app.tsx&device=${d.key}&memory=esp32`,
    href,
    poster: poster('light'),
    posterDark: poster('dark'),
    caption: (
      <>
        <TextLink href={href}>{label}</TextLink> in the scene editor: {blurb}. Previewed as a {onDevice}.
      </>
    ),
    liveCaption: (
      <>
        This is live: {label} - {blurb}. Change a class in <code>app.tsx</code> and the preview re-renders, as a{' '}
        {onDevice}. Sign in to keep what you change. Press{' '}
        <span className="inline-flex items-center gap-1 whitespace-nowrap rounded border bg-fd-background px-1.5 align-[-1px] font-medium text-fd-foreground">
          <Sparkles className="size-3.5" aria-hidden="true" />
          AI
        </span>{' '}
        to ask for changes.
      </>
    ),
  };
});

// The "Best for…" cards under Pick your hardware.
const hardwarePicks = [
  {
    best: 'Best for large photos',
    name: 'Seeed reTerminal E1004',
    note: '13.3" Spectra 6 color, on a 5000 mAh battery and an ESP32',
    href: '/devices/seeed-reterminal-e1004',
    image: '/images/devices/seeed-reterminal-e1004.jpg',
  },
  {
    best: 'Best for daily use',
    name: 'Seeed reTerminal Sticky',
    note: 'A 3.97" touch screen for a desk or a fridge, on an ESP32',
    href: '/devices/seeed-reterminal-sticky',
    image: '/images/devices/seeed-reterminal-sticky.jpg',
  },
  {
    best: 'Best for DIY',
    name: 'Waveshare 7.3" (E) e-Paper',
    note: 'Spectra 6 for a Pi or an ESP32, in a case you print',
    href: '/devices/waveshare-epd-7in3e',
    image: '/images/devices/waveshare-epd-7in3e.jpg',
  },
  {
    best: 'Best for Raspberry Pi',
    name: 'Pimoroni Inky Impression 7.3"',
    note: 'Spectra 6 that plugs onto a Pi, with four buttons',
    href: '/devices/pimoroni-inky-impression-7-2025',
    image: '/images/devices/pimoroni-inky-impression-spectra-7-1.jpg',
  },
];

/** A request, as a chat bubble in the AI cards. */
function AskBubble({ children }: { children: React.ReactNode }) {
  return (
    <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-fd-primary px-3 py-1.5 text-sm text-fd-primary-foreground">
      {children}
    </p>
  );
}

// The three ways to use AI with FrameOS: guide/cloud#developer, guide/scene-store#ai,
// guide/esp32#voice-chat. The demos quote the docs' own examples.
const aiWays: {
  icon: typeof Plug;
  title: string;
  body: React.ReactNode;
  href: string;
  linkLabel: string;
  demo: React.ReactNode;
}[] = [
  {
    icon: Plug,
    title: 'Connect your own agent',
    body: (
      <>
        Add FrameOS as an MCP server in Claude Code, Cursor or any other MCP client, from FrameOS Cloud or
        your own backend. Around 80 tools - frames, screenshots, scenes, renders, photo albums - and an
        agent only changes a frame when you ask it to.
      </>
    ),
    href: '/guide/cloud#developer',
    linkLabel: 'MCP server',
    demo: (
      <pre className="overflow-x-auto rounded-lg bg-fd-secondary p-3 font-mono text-[11px] leading-relaxed text-fd-muted-foreground">
        <span className="text-fd-foreground">$ claude mcp add \{'\n'}</span>
        {'  --transport http frameos \\\n'}
        {'  https://cloud.frameos.net/api/mcp \\\n'}
        {'  --header "Authorization: Bearer …"'}
      </pre>
    ),
  },
  {
    icon: Sparkles,
    title: 'Ask inside FrameOS Cloud',
    body: (
      <>
        Every scene has an AI panel. Describe the scene or the change: the assistant edits the code,
        renders the result, looks at it and fixes what&apos;s off, then you save it. Ask on the frames page
        and it puts scenes on your frames. A self-hosted backend has it too, with your OpenAI key.
      </>
    ),
    href: '/guide/scene-store#ai',
    linkLabel: 'Scene AI',
    demo: (
      <div className="space-y-2">
        <AskBubble>Make the clock bigger, show the weather for Tallinn</AskBubble>
        <AskBubble>Put a weather scene on the hallway frame</AskBubble>
      </div>
    ),
  },
  {
    icon: Mic,
    title: 'Hold a button and say it',
    body: (
      <>
        On a frame with a microphone, like the Seeed reTerminal E1002, the Sticky or the Waveshare
        PhotoPainter, hold the voice key and talk. It switches scenes, changes settings, plays an album,
        or has the AI build a new scene, shown as a preview until you install it.
      </>
    ),
    href: '/guide/esp32#voice-chat',
    linkLabel: 'Voice chat',
    demo: (
      <div className="space-y-2">
        <p className="flex items-center gap-2 text-xs font-medium text-fd-muted-foreground">
          <span className="rounded border bg-fd-secondary px-1.5 py-0.5 font-mono text-[11px] text-fd-foreground">REFRESH</span>
          held
          <Mic className="size-3.5 animate-pulse text-fd-primary" aria-hidden="true" />
        </p>
        <AskBubble>Make a scene that counts down to Friday</AskBubble>
      </div>
    ),
  },
];

function SectionTitle({ kicker, title, sub }: { kicker?: string; title: React.ReactNode; sub?: React.ReactNode }) {
  return (
    // The title may run wider than the text under it, so it stays on one line where it fits;
    // where it doesn't, its lines are balanced.
    <div className="mx-auto mb-10 max-w-4xl text-center">
      {kicker && <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-fd-primary">{kicker}</p>}
      <h2 className="text-balance text-3xl font-bold tracking-tight">{title}</h2>
      {sub ? <p className="mx-auto mt-3 max-w-2xl text-fd-muted-foreground">{sub}</p> : null}
    </div>
  );
}

// One address per page for search engines: www.frameos.net serves the same site.
export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function HomePage() {
  return (
    <main className="flex flex-col">
      {/* Hero */}
      <section className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 px-6 pb-20 pt-16 text-center md:pt-24">
        <h1 className="text-balance text-4xl font-bold tracking-tight md:text-6xl">
          One small OS for every kind of screen
        </h1>
        <p className="max-w-3xl text-balance text-lg text-fd-muted-foreground md:text-xl">
          FrameOS is a single binary that runs on an <TextLink href="/guide/esp32">ESP32</TextLink>, a{' '}
          <TextLink href="/guide/raspberry">Raspberry Pi</TextLink> or any Linux machine, an{' '}
          <TextLink href="/guide/android">Android</TextLink> device, or{' '}
          <TextLink href={links.playground}>in your browser</TextLink> as WebAssembly. It drives{' '}
          <TextLink href="/devices">e-ink, LCD, AMOLED and HDMI screens</TextLink>, from a 1.46&quot; round knob to
          a 32&quot; color e-paper poster, and runs its scenes as JavaScript apps natively on the device: no
          browser, no server.
        </p>
        <div className="mt-2 flex w-full flex-col items-center gap-4">
          <p className="text-fd-muted-foreground">
            You build them with web tech: a <code>.tsx</code> file with Tailwind classes.
          </p>
          <ul className="grid w-full gap-3 text-left text-sm sm:grid-cols-3">
            {[
              { icon: Code, title: 'Easy', body: 'If you can make a web page, you can make a scene, and preview it live as you type.' },
              { icon: Palette, title: 'Beautiful', body: 'Real layout, fonts, gradients and SVG, with the colors fitted to each panel.' },
              { icon: Sparkles, title: 'AI-assisted', body: 'Describe a scene, and the AI writes it, renders it and checks how it looks.' },
            ].map((point) => (
              <li key={point.title} className="rounded-xl border bg-fd-card p-4">
                <p className="flex items-center gap-2 font-semibold">
                  <point.icon className="size-4 shrink-0 text-fd-primary" aria-hidden="true" />
                  {point.title}
                </p>
                <p className="mt-1 text-fd-muted-foreground">{point.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="max-w-2xl text-balance text-fd-muted-foreground">
          Each frame runs on its own, or you manage it from a control plane: a{' '}
          <TextLink href="/guide/backend">self-hosted backend</TextLink> or{' '}
          <TextLink href="/guide/cloud">FrameOS Cloud</TextLink>. It moves between them without reflashing.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/guide"
            className="inline-flex items-center rounded-lg bg-fd-primary px-5 py-2.5 font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
          >
            Get started
          </Link>
          <Link
            href={links.playground}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 font-medium transition-colors hover:bg-fd-accent"
          >
            <Play className="size-4" aria-hidden="true" />
            Try it in your browser
          </Link>
        </div>
        <p className="text-sm text-fd-muted-foreground">
          Free &amp; open source{' '}
          <TextLink href="/blog/why-frameos">since 2023</TextLink>{' '}
          (AGPL-3.0) · Works offline · Cloud optional · Yours forever
        </p>
      </section>

      {/* What can you do with it? */}
      <section className="border-t">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <SectionTitle
            kicker="What can you do with it?"
            title="From picture frames to pocket computers"
            sub="The same FrameOS runs every one of these. Install a scene in one click, then change it down to the source."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map((useCase, i) => (
              <div key={useCase.title} className="flex flex-col overflow-hidden rounded-xl border bg-fd-card">
                <CardSlideshow slides={useCase.slides} delay={(i % 3) * 1500 + Math.floor(i / 3) * 500} className="border-b" />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-semibold">{useCase.title}</h3>
                  <p className="mt-2 text-sm text-fd-muted-foreground">{useCase.body}</p>
                  {useCase.link ? (
                    <TextLink href={useCase.link.href} className="mt-auto self-start pt-4 text-sm font-medium">
                      {useCase.link.label} →
                    </TextLink>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JSX + Tailwind on an ESP32 */}
      <section className="border-t bg-fd-card/50">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <SectionTitle
            kicker="JSX + Tailwind on a microcontroller"
            title="Written like a web app. Running on an ESP32."
            sub={
              <>
                Build a frame&apos;s UI like a web app: a <code>.tsx</code> file with Tailwind classes,{' '}
                <code>onClick</code>, sliders and text fields, which all build up to an SVG. The ESP32 renders it
                on the chip, React-style, redrawing only what changed - no server, no browser. The same file runs
                on a Pi, on HDMI, on e-paper and in your browser.
                {/* The editor below is live only where it loads: wide screens (LiveSceneEmbed). */}
                <span className="hidden md:inline"> Try it below, it&apos;s live!</span>
              </>
            }
          />
          <LiveSceneEmbed
            scenes={jsxScenes}
            moreHref={links.sceneStore}
            moreLabel="All scenes in the store"
            className="mx-auto max-w-6xl"
          />
          <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                stat: '~85 ms',
                title: 'from tap to picture',
                body: 'A tap on a JSX smart-home panel on a 480x480 SenseCAP Indicator. Only what changed is redrawn.',
              },
              {
                stat: '29.5 fps',
                title: 'animated JSX',
                body: 'The DVD logo bounce, written as JSX, on the same ESP32-S3 LCD.',
              },
              {
                stat: 'Real UI',
                title: 'not just pictures',
                body: 'Flexbox and grid, gradients, inline SVG icons, inputs with an on-screen keyboard, select boxes and lists that scroll.',
              },
              {
                stat: 'One file',
                title: 'every screen',
                body: (
                  <>
                    <code>sm:</code> to <code>2xl:</code> and <code>portrait:</code> follow the panel, and{' '}
                    <code>app.frame.color</code> says when to switch to high contrast.
                  </>
                ),
              },
            ].map((f) => (
              <div key={f.stat} className="rounded-xl border bg-fd-background p-5">
                <p className="text-2xl font-bold tracking-tight text-fd-primary">{f.stat}</p>
                <p className="mb-2 font-semibold">{f.title}</p>
                <p className="text-sm text-fd-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/guide/apps#jsx-uis"
              className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
            >
              JSX interfaces guide
            </Link>
            <Link
              href={links.playground}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-lg border border-fuchsia-500/40 bg-fd-background py-[9px] pl-3 pr-5 font-medium transition-colors hover:border-fuchsia-500/70 hover:bg-fd-accent"
            >
              <span aria-hidden="true" className="playground-shimmer pointer-events-none absolute inset-0" />
              <span aria-hidden="true" className="relative inline-flex size-6 items-center justify-center">
                <span className="playground-glow absolute inset-0 rounded-full bg-gradient-to-br from-fuchsia-500 via-violet-500 to-sky-400 transition-transform group-hover:scale-110" />
                <Play className="relative ml-0.5 size-3 fill-white text-white" />
                <Sparkles className="playground-twinkle absolute -right-2.5 -top-2 size-3.5 fill-amber-300 text-amber-400" />
                <Sparkles className="playground-twinkle absolute -bottom-1.5 -left-2 size-3 fill-fuchsia-300 text-fuchsia-400 [animation-delay:0.8s]" />
                <Sparkles className="playground-twinkle absolute -bottom-2 -right-2 size-2 fill-sky-300 text-sky-400 [animation-delay:1.6s]" />
              </span>
              <span className="relative">Full screen Playground</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Color calibration */}
      <section className="border-t">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <SectionTitle
            kicker="Made for photography"
            title="Colors that actually look good"
            sub={
              <>
                FrameOS maps each image&apos;s luminance histogram, and fits its range onto the shades the panel
                can actually show. We then dither with a hashed jitter to smooth out jagged lines and gradients.
                Drag the handle to compare. Want more? Grade each photo by hand, or manage your whole library
                with the built-in Photos feature.
                <span className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm font-medium">
                  <TextLink href="/guide/colors">Color controls guide →</TextLink>
                  <TextLink href="/guide/photos">Photos guide →</TextLink>
                </span>
              </>
            }
          />
          <CompareGallery
            className="mx-auto max-w-[800px]"
            photos={calibrationPhotos}
            width={800}
            height={480}
            beforeLabel="Clipped"
            afterLabel="FrameOS"
          />
          <p className="mt-3 text-center text-sm text-fd-muted-foreground">
            Each pair is the editor&apos;s preview for a 7.3&quot; Spectra 6 panel at its real 800x480 pixels.
          </p>
        </div>
      </section>

      {/* Raspberry Pi or ESP32 */}
      <section className="border-t bg-fd-card/50">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-fd-primary">
              Pick your hardware
            </p>
            <h2 className="mb-4 text-3xl font-bold tracking-tight">
              Raspberry Pi or ESP32?
            </h2>
            <div className="flex flex-col gap-3 text-fd-muted-foreground">
              <p>
                A <TextLink href="/guide/raspberry"><strong>Raspberry Pi</strong></TextLink> is the classic option. Any model from the Zero W to the Pi 5 will do.
                Supports <TextLink href="/devices">120+ e-ink panels</TextLink> and other outputs like HDMI. You can manage the frame through{' '}
                <TextLink href="/guide/control">their own admin page and HTTP API</TextLink>. Boot
                from a <TextLink href="/guide/raspberry#option-1-prebuilt-frameos-sd-image-recommended">prebuilt SD image</TextLink>{' '}
                or <TextLink href="/guide/raspberry#option-3-no-ssh-install-with-a-script">install on any Linux</TextLink> with a shell script.
              </p>
              <p>
                An <TextLink href="/guide/esp32"><strong>ESP32-S3</strong></TextLink> lets you build battery-powered frames that <TextLink href="/guide/esp32#power">deep-sleep between refreshes</TextLink>.
                It's still the full FrameOS experience. Everything is rendered on device, including 50MB JPEGs.
                The easiest start is a ready-made <TextLink href="/devices/seeed-buying-guide">Seeed Studio reTerminal</TextLink>: pick
                its preset at <TextLink href="https://flash.frameos.net/">flash.frameos.net</TextLink> and flash it from the browser, no account needed. Waveshare&apos;s <TextLink href="/devices/waveshare-esp32-s3-photopainter">PhotoPainter</TextLink>,
                Seeed&apos;s XIAO ePaper boards, TRMNL kits and <TextLink href="/guide/esp32#supported-boards">custom setups</TextLink> work too.
                Boards without PSRAM (e.g. ESP32-C3) run as thin clients.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium">
              <TextLink href="/guide/raspberry">Raspberry Pi guide →</TextLink>
              <TextLink href="/guide/esp32">ESP32 guide →</TextLink>
              <TextLink href="/guide/esp32#raspberry-pi-or-esp32">Which one should I pick?</TextLink>
              <TextLink href="/devices">See all supported devices →</TextLink>
            </div>
          </div>
          <LightboxImage
            src="/images/photos/esp32-waveshare-7in3.jpg"
            alt="An ESP32-S3 wired to a 7.3 inch Waveshare e-paper panel, showing a rendered scene"
            width={1600}
            height={1200}
            caption="An ESP32-S3 wired to a Waveshare 7.3&quot; e-paper HAT, rendering a scene on the chip"
          />
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 lg:grid-cols-4">
          {hardwarePicks.map((pick) => (
            <Link
              key={pick.href}
              href={pick.href}
              className="group relative aspect-square overflow-hidden rounded-xl border bg-white"
            >
              <Image
                src={pick.image}
                alt={pick.name}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 bg-gradient-to-t from-black/85 via-black/60 to-transparent px-3.5 pb-4 pt-12 text-white">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/80">{pick.best}</span>
                <span className="text-sm font-semibold leading-snug group-hover:underline">{pick.name}</span>
                <span className="hidden text-sm leading-snug text-white/80 sm:block">{pick.note}</span>
              </div>
            </Link>
          ))}
        </div>
        </div>
      </section>

      {/* Pick your software */}
      <section className="border-t">
        <div className="mx-auto w-full max-w-4xl px-6 py-20">
          <SectionTitle
            kicker="Pick your software"
            title="How do you want to get started?"
            sub="All three render on the device, and a frame can move between them without reflashing."
          />
          <InstallPathChooser hideHeader />
          <p className="mt-6 text-center text-sm text-fd-muted-foreground">
            On an iPhone or iPad? Manage your cloud or backend frames with the{' '}
            <TextLink href="/guide/ios">FrameOS app</TextLink>, on the{' '}
            <TextLink href="https://apps.apple.com/app/frameos/id6833601416">App Store</TextLink>.
          </p>
        </div>
      </section>

      {/* Static or real time */}
      <section className="border-t bg-fd-card/50">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <SectionTitle
            kicker="Batteries included"
            title="Static or real time"
            sub="One OS for both kinds of frame. On e-ink, a scene renders when it's due and the frame sleeps in between. On a touch screen it runs live, answers taps and redraws only what changed. Either way, scenes install with one click and are editable down to the source."
          />
          <div className="grid gap-12 md:grid-cols-2 md:gap-10">
            {sceneHalves.map((half) => (
              // A column, so both halves' grids line up whatever their blurbs' length.
              <div key={half.title} className="flex flex-col">
                <h3 className="text-xl font-semibold tracking-tight">{half.title}</h3>
                <p className="mt-1 text-sm text-fd-muted-foreground">{half.blurb}</p>
                <div className="mt-auto grid grid-cols-2 gap-3 pt-5">
                  {half.scenes.map((s) => (
                    <Link
                      key={s.slug}
                      href={`${links.sceneStore}/s/${s.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`${s.name} - open in the scene store`}
                      className="group block"
                    >
                      <Image
                        src={s.src}
                        alt={s.alt}
                        width={400}
                        height={300}
                        className="aspect-[4/3] w-full rounded-lg border object-cover transition-opacity group-hover:opacity-80"
                      />
                      <span className="mt-1.5 block text-sm font-medium text-fd-muted-foreground group-hover:text-fd-foreground">
                        {s.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={links.sceneStore}
              className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
            >
              Browse the scene store
            </Link>
            <Link
              href="/guide/scene-store"
              className="inline-flex items-center rounded-lg border px-5 py-2.5 font-medium transition-colors hover:bg-fd-accent"
            >
              How installing works
            </Link>
          </div>
        </div>
      </section>

      {/* AI */}
      <section className="border-t">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <SectionTitle
            kicker="Also intelligent"
            title="Just ask for a scene"
            sub="Plug in your own agent, chat with the assistant in FrameOS Cloud, or talk to the frame itself. A scene the AI makes is rendered and checked before it reaches a frame, and a switch in Settings turns AI off."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {aiWays.map((way) => (
              <div key={way.title} className="flex flex-col rounded-xl border bg-fd-card p-5">
                <div className="mb-5 flex min-h-28 flex-col justify-center">{way.demo}</div>
                <h3 className="flex items-center gap-2 font-semibold">
                  <way.icon className="size-4 text-fd-primary" aria-hidden="true" />
                  {way.title}
                </h3>
                <p className="mt-2 text-sm text-fd-muted-foreground">{way.body}</p>
                <TextLink href={way.href} className="mt-auto self-start pt-4 text-sm font-medium">
                  {way.linkLabel} guide →
                </TextLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Maker */}
      <section className="border-t bg-fd-card/50">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-fd-primary">
              Case Maker
            </p>
            <h2 className="mb-4 text-3xl font-bold tracking-tight">
              Design a printable case around your exact frame
            </h2>
            <div className="flex flex-col gap-3 text-fd-muted-foreground">
              <p>
                The FrameOS Case Maker generates parametric, 3D-printable enclosures for supported
                panels and Raspberry Pi layouts. Pick a template, tune the depth and bezel, add
                wall mounts, kickstands, USB-C cutouts and screw posts, then download the STL.
              </p>
              <p>
                It is built for the same hardware database as the docs, so common Waveshare and
                Pimoroni builds start from sane dimensions instead of a blank CAD file.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={links.caseMaker}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
              >
                Open Case Maker
                <ExternalLink className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/cases"
                className="inline-flex items-center rounded-lg border px-5 py-2.5 font-medium transition-colors hover:bg-fd-accent"
              >
                Read the case guide
              </Link>
            </div>
          </div>
          <Link
            href={links.caseMaker}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open the FrameOS Case Maker"
          >
            <Image
              src="/images/guide/casemaker.png"
              alt="The FrameOS Case Maker interface for configuring a 3D-printed frame enclosure"
              width={2558}
              height={1970}
              className="aspect-[4/3] w-full rounded-xl border object-cover object-top"
            />
          </Link>
        </div>
      </section>

      {/* Video */}
      <section className="border-t">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <SectionTitle
            kicker="Watch a full build (Raspberry Pi)"
            title="From bare panel to finished frame"
            sub="Recorded over a year ago, before FrameOS Cloud and ESP32 support existed."
          />
          <div className="mx-auto max-w-4xl">
            <iframe
              className="aspect-video w-full rounded-xl border"
              src="https://www.youtube-nocookie.com/embed/jutMOLQYxSw"
              title="eInk Spectra frame build guide - Waveshare vs Pimoroni"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t bg-fd-card/50">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-6 py-20 text-center">
          <h2 className="text-3xl font-bold tracking-tight">Build your first frame this weekend</h2>
          <p className="text-fd-muted-foreground">
            A standalone Pi or ESP32, a self-hosted backend, or a FrameOS Cloud account - the guide walks
            through all three, and the frame you end up with is the same.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/guide"
              className="rounded-lg bg-fd-primary px-5 py-2.5 font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
            >
              Read the setup guide
            </Link>
            <Link
              href={links.github}
              className="rounded-lg border px-5 py-2.5 font-medium transition-colors hover:bg-fd-accent"
            >
              GitHub
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
            <TextLink href={links.discord} className="font-medium">
              Join the Discord
            </TextLink>
            <span className="text-fd-muted-foreground">·</span>
            <TextLink href={links.newsletter} className="font-medium">
              Newsletter
            </TextLink>
          </div>
        </div>
      </section>
    </main>
  );
}
