import { ToolPageTemplate, buildToolMetadata } from '@/components/tool-page-template';
import { AudioCutter } from '@/components/audio/audio-cutter';
import { audioToolConfigs } from '@/lib/audio-configs';

export const metadata = buildToolMetadata(
  'audio-cutter',
  'Audio Cutter',
  'Cut out unwanted sections from audio files. Keep multiple segments, merge them. Free, runs in browser.'
);

const relatedSlugs = ['audio-trimmer', 'audio-merger', 'mp3-cutter'];

export default function AudioCutterPage() {
  return (
    <ToolPageTemplate
      slug="audio-cutter"
      relatedSlugs={relatedSlugs}
      blurColor="bg-amber-400/20"
      seo={{
        whatIs: `The Audio Cutter removes sections from an audio file by defining the exact ranges you want to keep. Add one or more time segments in seconds, and the tool extracts each range and joins the kept pieces into a single MP3 file. Cutting is done with stream copy — the audio data is not re-encoded — so an MP3 input keeps its original sound quality.`,
        howTo: [
          'Drag an audio file into the upload area or click to browse. The file loads into the built-in player and its duration sets the initial segment.',
          'Adjust the start and end times of Segment 1 in seconds, or click "Add Segment" to keep additional ranges. Times are validated: each segment must start before it ends, stay within the file duration, and segments must not overlap.',
          'Click "Cut & Merge Audio". Each segment is extracted with FFmpeg\'s stream copy and the pieces are joined in the order you listed them.',
          'Preview the result in the player on the right, then click "Download MP3" to save it. The download keeps your original file name with a _cut suffix.',
        ],
        benefits: [
          { title: 'Stream-copy cutting', description: 'Segments are extracted with FFmpeg\'s -c:a copy mode, which moves audio data into the output without re-encoding. Cutting a long file is fast because no audio is decoded and re-compressed.' },
          { title: 'Keep as many sections as you need', description: 'Define several non-overlapping ranges — for example the intro, the chorus, and the outro of a track — and the tool merges them into one file in the order you listed them.' },
          { title: 'Exact numeric control', description: 'You enter start and end times in seconds with 0.1 second precision instead of dragging imprecise handles on a waveform.' },
          { title: 'Nothing is uploaded', description: 'Processing runs in your browser through FFmpeg.wasm (WebAssembly). The file stays on your device.' },
        ],
        faqs: [
          { q: 'Does cutting reduce audio quality?', a: 'For MP3 input, no. The tool uses stream copy, so the original audio data is placed into the output file without re-encoding. The quality is identical to the source.' },
          { q: 'Can I cut WAV, FLAC, or other formats?', a: 'Segments are copied, not converted, and the output is an MP3 container. If cutting a non-MP3 file fails or sounds wrong, convert it to MP3 with the Audio Converter first, then cut it.' },
          { q: 'Can I keep the middle section and delete the rest?', a: 'The tool keeps the ranges you define and discards everything else. To keep the middle of a file, define one segment that starts where the unwanted intro ends and ends where the unwanted outro begins.' },
          { q: 'What do the segment time fields mean?', a: 'Times are in seconds, measured from the start of the file. Use the player to find where a section starts and ends, then enter those values (for example 12.5 to 45.0).' },
          { q: "Why can't segments overlap?", a: 'Overlapping ranges are ambiguous — the same audio would appear twice in the output. The tool validates your ranges and reports the offending segment number before processing.' },
        ],
      }}
    >
      <AudioCutter />
    </ToolPageTemplate>
  );
}