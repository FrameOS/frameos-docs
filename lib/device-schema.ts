import { z } from 'zod';

const deviceCaseSchema = z.object({
  label: z.string(),
  url: z.string(),
  image: z.string().optional(),
});

// Manufacturer wikis, datasheets, docs, firmware repos - anything worth linking
// besides the store page in productUrl.
const deviceLinkSchema = z.object({
  label: z.string(),
  url: z.string(),
});

const devicePlatformSchema = z.enum([
  'raspberry-pi',
  'esp32-s3',
  // The Espressif ESP-Mosaico's chip: renders on the device like an S3.
  'esp32-s31',
  // Thin clients: no on-device renderer, the backend renders and the board draws.
  'esp32-c3',
  // The classic ESP32 (WROOM-32), no PSRAM: a thin client like the C3.
  'esp32',
  'pico-w',
  'pico-2w',
  // The FrameOS Frame app on an Android phone, tablet or photo frame.
  'android',
]);

// Structured specs for pages in content/docs/devices - these power the
// searchable device database on /devices and the spec card on each page.
export const deviceSchema = z.object({
  vendor: z.string(),
  model: z.string(),
  // driver id in the FrameOS backend, e.g. "waveshare.EPD_7in3e"
  driver: z.string(),
  // exact label in the backend's device dropdown
  label: z.string().optional(),
  technology: z.string(),
  interface: z.string(),
  // diagonal in inches
  diagonal: z.number().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
  colors: z.string(),
  colorCount: z.number().optional(),
  colorClass: z.enum(['bw', 'accent', 'gray', 'acep', 'spectra', 'rgb', 'varies']).optional(),
  buttons: z.number().optional(),
  // also works with the ESP32-S3 firmware (embedded/esp32 in the main repo)
  esp32: z.boolean().optional(),
  // unsupported: a page for hardware FrameOS can't drive yet, so people can find out where it stands
  status: z.enum(['tested', 'untested', 'unsupported']).default('untested'),
  productUrl: z.string().optional(),
  // product photo under public/images/devices, e.g. "/images/devices/trmnl-og.jpg"
  image: z.string().optional(),
  links: z.array(deviceLinkSchema).optional(),
  cases: z.array(deviceCaseSchema).optional(),
  platforms: z.array(devicePlatformSchema).optional(),
  // The board key flash.frameos.net takes (?board=<key>): the ESP32-S3 hardware preset's key in the
  // main repo (ESP32_HARDWARE_PRESET_CONFIGS). Set on a board the flasher sets up standalone; the
  // spec card then links to it.
  flasherBoard: z.string().optional(),
});

export type Device = z.infer<typeof deviceSchema>;
