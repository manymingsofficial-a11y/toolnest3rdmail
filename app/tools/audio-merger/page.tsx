import { ToolPageTemplate, buildToolMetadata } from '@/components/tool-page-template';
import { AudioMerger } from '@/components/audio/audio-merger';
import { audioToolConfigs } from '@/lib/audio-configs';

export const metadata = buildToolMetadata(
  'audio-merger',
  'Audio Merger',
  'Combine multiple audio files into one. Reorder tracks, choose format. Free, runs in browser.'
);

const relatedSlugs = ['audio-cutter', 'audio-trimmer', 'merge-audio'];

export default function AudioMergerPage() {
  return (
    <ToolPageTemplate
      slug="audio-merger"
      relatedSlugs={relatedSlugs}
      blurColor="bg-emerald-400/20"
      seo={{
        whatIs: `The Audio Merger joins two or more audio files into one continuous track. Add your files, arrange them in the playback order you want with the up and down arrows, pick an output format, and the tool concatenates them with FFmpeg. Because inputs are decoded and re-encoded to the chosen format, MP3, WAV, OGG, M4A, and FLAC files can be mixed in a single merge.`,
        howTo: [
          'Drag two or more audio files into the upload area or click to browse. You can also use "Add More Files" to append more later.',
          'Put the files in the order they should play: use the up and down arrow buttons on each row. The number beside each file shows its position.',
          'Remove any file you did not mean to include with the X button.',
          'Choose the output format — MP3, WAV, AAC (M4A), FLAC, Opus, or OGG.',
          'Click "Merge Audio". FFmpeg decodes every input and joins them into one file in your chosen format.',
          'Preview the result and click "Download Merged Audio" to save it.',
        ],
        benefits: [
          { title: 'Mix input formats in one merge', description: 'Because every input is decoded and re-encoded, you can join an MP3 voice memo with a WAV recording without converting either one first.' },
          { title: 'Full control of playback order', description: 'Reorder the queue with the arrow buttons until the sequence is right, and delete stragglers, before committing to the merge.' },
          { title: 'Six output formats', description: 'Pick MP3 or AAC for podcasts and sharing, WAV or FLAC for archiving and further editing, or Opus and OGG for compact web audio.' },
          { title: 'Nothing is uploaded', description: 'Processing runs in your browser through FFmpeg.wasm (WebAssembly). The files stay on your device.' },
        ],
        faqs: [
          { q: 'Can I merge files with different formats?', a: 'Yes. Each input is decoded and re-encoded to the selected output format, so mixed inputs like MP3 + WAV + FLAC are joined cleanly. This re-encoding step is also why there is no gap or click between tracks.' },
          { q: 'Does merging reduce audio quality?', a: 'Re-encoding to a lossy format (MP3, AAC, Opus, OGG) introduces a small amount of quality loss — once, not per file. Choosing WAV or FLAC output keeps the result lossless. Source files themselves are never modified.' },
          { q: 'How many files can I merge at once?', a: 'There is no fixed count, but every file is held in your browser\'s memory during processing. Large batches (roughly 15+ long files) may fail on phones or older computers; merging in smaller groups works reliably.' },
          { q: 'Can I merge different sample rates or channel counts?', a: 'The tool joins the files as they are. Files with very different sample rates or stereo/mono settings may play too fast, too slow, or mono in the result — convert them to a common format first for consistent output.' },
          { q: 'What is the difference between this and the Audio Cutter?', a: 'The Merger combines multiple whole files into one. The Cutter extracts specific time ranges from a single file. Use the Cutter first if you need to trim clips before joining them.' },
        ],
      }}
    >
      <AudioMerger />
    </ToolPageTemplate>
  );
}