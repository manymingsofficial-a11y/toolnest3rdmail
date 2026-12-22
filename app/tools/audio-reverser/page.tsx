import { ToolPageTemplate, buildToolMetadata } from '@/components/tool-page-template';
import { AudioReverser } from '@/components/audio/audio-reverser';
import { audioToolConfigs } from '@/lib/audio-configs';

export const metadata = buildToolMetadata(
  'audio-reverser',
  'Audio Reverser',
  'Play audio backwards. Reverse the entire audio file. Free, runs in browser with FFmpeg.'
);

const relatedSlugs = ['audio-trimmer', 'audio-cutter', 'reverse-audio'];

export default function AudioReverserPage() {
  return (
    <ToolPageTemplate
      slug="audio-reverser"
      relatedSlugs={relatedSlugs}
      blurColor="bg-purple-400/20"
      seo={{
        whatIs: `The Audio Reverser plays a file backwards: the first second becomes the last, and the last becomes the first. Upload an audio file and the tool reverses the audio samples with FFmpeg's areverse filter, then encodes the result in the output format you pick. Reversal always requires re-encoding, since the audio data itself is rewritten.`,
        howTo: [
          'Drag an audio file into the upload area or click to browse. The file name and size appear once loaded.',
          'Choose the output format — MP3, WAV, AAC (M4A), FLAC, Opus, or OGG.',
          'Click "Reverse Audio". FFmpeg applies the areverse filter and re-encodes the result, which can take a few seconds for longer files.',
          'Preview the reversed audio, then click "Download Reversed Audio" to save it with a _reversed suffix.',
        ],
        benefits: [
          { title: 'True sample-level reversal', description: 'The areverse filter plays the audio data backwards, the same effect used for reversed vocal "hidden messages", backwards cymbal swells in music production, and sound-design effects.' },
          { title: 'Choose a lossless output', description: 'Selecting WAV or FLAC output preserves the reversed audio without compression loss — useful if you plan to edit the result further in an audio editor.' },
          { title: 'Nothing is uploaded', description: 'Processing runs in your browser through FFmpeg.wasm (WebAssembly). The file stays on your device.' },
        ],
        faqs: [
          { q: 'Does reversing audio reduce quality?', a: 'Reversal requires full re-encoding. WAV and FLAC outputs are lossless, so the reversed audio is as good as the source. MP3, AAC, Opus, and OGG are lossy formats, so one generation of quality loss is added.' },
          { q: 'Can I reverse just part of the audio?', a: 'This tool reverses the entire file. To reverse one section, trim that section first with the Audio Trimmer, reverse the clip, then join it back with the Audio Merger.' },
          { q: 'Why does the tool re-encode my file?', a: 'Reversing means writing the audio data in a new order, which cannot be done by copying the file as-is. The tool decodes the audio, reverses the samples, and encodes a new file in your chosen format.' },
          { q: 'What formats are supported?', a: 'MP3, WAV, OGG, M4A, and FLAC inputs. Output: MP3, WAV, AAC, FLAC, Opus, or OGG.' },
          { q: 'Is my data sent to a server?', a: 'No. All processing happens locally in your browser. Your input never leaves your device.' },
        ],
      }}
    >
      <AudioReverser />
    </ToolPageTemplate>
  );
}