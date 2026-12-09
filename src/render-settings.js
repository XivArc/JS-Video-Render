// Output size is independent of bitrate. Resolve native size per source file.
export const EXPORT_FORMATS = {
  mp4: {
    id: 'mp4',
    label: 'MP4 · H.264',
    extension: 'mp4',
    fileSuffix: '',
    muxer: 'mp4',
    mime: 'video/mp4',
    alpha: false,
    usesBitrate: true,
    codec: 'libx264',
    ffprobeCodec: 'h264',
    tag: 'H.264',
    summary: 'FFmpeg / x264',
  },
  'mov-prores4444': {
    id: 'mov-prores4444',
    label: 'MOV · Apple ProRes 4444 (Alpha)',
    extension: 'mov',
    fileSuffix: '_prores4444_alpha',
    muxer: 'mov',
    mime: 'video/quicktime',
    alpha: true,
    usesBitrate: false,
    codec: 'prores_ks',
    ffprobeCodec: 'prores',
    tag: 'ProRes 4444',
    summary: 'FFmpeg / Apple ProRes 4444 · Alpha (yuva444p10le)',
  },
  'mov-png': {
    id: 'mov-png',
    label: 'MOV · QuickTime PNG (Alpha)',
    extension: 'mov',
    fileSuffix: '_png_alpha',
    muxer: 'mov',
    mime: 'video/quicktime',
    alpha: true,
    usesBitrate: false,
    codec: 'png',
    ffprobeCodec: 'png',
    tag: 'QuickTime PNG',
    summary: 'FFmpeg / QuickTime PNG · Lossless Alpha (rgba)',
  },
};

export function getExportFormat(id) {
  const format = EXPORT_FORMATS[id];
  if (!format) throw new Error('Choose a supported video format.');
  return format;
}

export function isAlphaFormat(id) {
  return Boolean(EXPORT_FORMATS[id]?.alpha);
}

export function proresBitsPerMb(settings) {
  if (!Number.isFinite(settings?.bitrate) || settings.bitrate <= 0 ||
      !Number.isFinite(settings?.width) || !Number.isFinite(settings?.height) || !Number.isFinite(settings?.fps)) {
    return null;
  }
  const mbPerFrame = Math.ceil(settings.width / 16) * Math.ceil(settings.height / 16);
  const raw = Math.round(settings.bitrate / (settings.fps * mbPerFrame));
  return Math.max(200, Math.min(8000, raw));
}

export function validateDimensions(width, height) {
  if (![width, height].every(value => Number.isInteger(value) && value >= 16 && value <= 4096 && value % 2 === 0)) {
    throw new Error('Resolution must use even width and height values from 16 to 4096 pixels.');
  }
  return { width, height };
}

export function exportDimensions(settings, meta) {
  return settings.resolution === 'native' ? validateDimensions(meta?.width, meta?.height) :
    validateDimensions(settings.width, settings.height);
}
