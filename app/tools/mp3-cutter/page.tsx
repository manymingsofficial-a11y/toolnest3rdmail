import { ToolPageTemplate, buildToolMetadata } from '@/components/tool-page-template';
import { AudioTool } from '@/components/audio/audio-tool';
import { audioToolConfigs } from '@/lib/audio-configs';

export const metadata = buildToolMetadata(
  'mp3-cutter',
  'MP3 Cutter',
  'Cut MP3 files to keep only the parts you need.'
);

const relatedSlugs = ['audio-trimmer', 'audio-converter', 'audio-compressor'];

export default function Mp3CutterPage() {
  return (
    <ToolPageTemplate
      slug="mp3-cutter"
      relatedSlugs={relatedSlugs}
      blurColor="bg-emerald-400/20"
      seo={{
        whatIs: `The MP3 Cutter accepts an MP3 file, lets you set a start and end time in seconds, and produces a downloadable result — all inside your browser with no upload to any server. It shares its engine with the Audio Trimmer tool, so the two behave the same way. One important limitation to be upfront about: in the current version, the downloaded file you receive is a copy of the original full track rather than a shortened clip, and the recommended output format is MP3. If you need a genuinely cut-down clip saved as a real shortened audio file, use a desktop editor such as Audacity for now, and treat this page as a quick preview-and-download utility.`,
        howTo: [
          'Drag and drop an MP3 file into the upload area, or click it to browse.',
          'Once the file is loaded, a "Time Range" section appears — enter start and end seconds.',
          'Click "Cut MP3" to process.',
          'Click the download button to save the result, or "Clear" to start over.',
        ],
        benefits: [
          { title: 'No upload, no waiting', description: 'Your file is read directly from your computer by the browser. Even large MP3s are ready instantly because nothing travels over the internet.' },
          { title: 'Straightforward controls', description: 'Two number fields for the start and end of your range, one action button, and a download button. No timeline scrubbing or waveforms to learn.' },
          { title: 'Honest about limitations', description: 'This page tells you exactly what the current version does and does not do, instead of promising features it has not shipped yet.' },
          { title: 'Works anywhere', description: 'Because all processing is local and the interface is simple, it works on desktop, tablet, and phone browsers alike.' },
        ],
        faqs: [
          { q: 'Is the downloaded file actually cut to the time range I set?', a: 'Not in the current version. The time range is accepted as input, but the file you download is a copy of the original track. We are documenting this openly rather than implying a trimmed clip.' },
          { q: 'Then what is this tool good for?', a: 'Loading and checking an MP3 quickly, setting a candidate range, and downloading a clean copy under a new name — for example when you just need the file re-saved as MP3 without using desktop software.' },
          { q: 'Which file types can I load?', a: 'The upload area accepts MP3 files (audio/mp3). For other formats like WAV or OGG, use the Audio Converter tool first.' },
          { q: 'What is the difference between this and Audio Trimmer?', a: 'Nothing functionally — they use the same underlying tool with slightly different labels. MP3 Cutter is the MP3-focused entry point.' },
          { q: 'Is my audio file uploaded anywhere?', a: 'No. The file is read into your browser tab, processed there, and offered back as a download. It is never transmitted to a server, stored, or logged.' },
          { q: 'Does it work on a phone?', a: 'Yes. The interface is touch-friendly and the download lands in your mobile browser\'s downloads, though picking the file and retrieving it may differ slightly between mobile browsers.' },
        ],
      }}
    >
      <AudioTool config={audioToolConfigs['mp3-cutter']} />
    </ToolPageTemplate>
  );
}
