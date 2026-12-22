import { ToolPageTemplate, buildToolMetadata } from '@/components/tool-page-template';
import { AudioTool } from '@/components/audio/audio-tool';
import { audioToolConfigs } from '@/lib/audio-configs';

export const metadata = buildToolMetadata(
  'speech-to-text',
  'Speech to Text',
  'Transcribe spoken audio into text using your browser.'
);

const relatedSlugs = ['voice-recorder', 'text-to-speech', 'word-counter'];

export default function SpeechToTextPage() {
  return (
    <ToolPageTemplate
      slug="speech-to-text"
      relatedSlugs={relatedSlugs}
      blurColor="bg-green-400/20"
      seo={{
        whatIs: `The Speech to Text tool listens through your microphone and turns your words into written text live, as you speak. It uses the speech recognition engine built into your browser: the audio is handled by the same system your browser already trusts for voice features, and the transcription appears in a panel on the page while you talk. Clicking the microphone starts a listening session; clicking again stops it. Words are added continuously, so you see the sentence building in real time. Be aware of two real constraints: the transcription language follows your browser and system settings rather than being selectable here, and the tool transcribes a live microphone — it does not accept pre-recorded audio files in the current version. It works best in Chromium-based browsers such as Chrome and Edge, which have the widest speech recognition support.`,
        howTo: [
          'Allow microphone access when your browser asks — the tool cannot listen without it.',
          'Click the large microphone button. It turns red and pulses while listening.',
          'Speak clearly at a normal pace. The transcript builds in the panel as you talk.',
          'Click the red button again to stop. The final text stays on the page.',
          'Read, copy, or clear the transcript and start a new session whenever you like.',
        ],
        benefits: [
          { title: 'Live transcription', description: 'Words appear while you are still speaking, not after a processing wait, so you can spot mistakes immediately and restate them.' },
          { title: 'No typing required', description: 'Capture notes, draft messages, or get thoughts down hands-free — useful when typing is slow or impractical.' },
          { title: 'Nothing saved on a server', description: 'The tool holds the transcript only in your current page. Close the tab and it is gone; nothing is stored or sent to us.' },
          { title: 'Simple one-button design', description: 'One button starts and stops everything. No accounts, no configuration screens, no settings to get lost in.' },
        ],
        faqs: [
          { q: 'Can I upload an audio file instead of speaking?', a: 'No. The current version only recognizes speech from your live microphone. It does not accept recorded files.' },
          { q: 'Which browsers support this?', a: 'Browsers offering the Web Speech recognition API, chiefly Chrome and Edge. In browsers without it, the tool explains that speech recognition is not supported instead of failing silently.' },
          { q: 'Why does it transcribe the wrong words?', a: 'Accuracy depends on your microphone quality, background noise, and speaking pace. Recognition also follows your system\'s language settings — if the wrong language is set, results suffer.' },
          { q: 'Can I choose a different language?', a: 'Not in the current version. The recognition language follows your browser and system configuration rather than a control on this page.' },
          { q: 'Is my voice recorded or stored?', a: 'The audio is processed by your browser\'s speech recognition while the session runs. The tool keeps only the resulting text on the page; nothing is saved after you leave.' },
          { q: 'Does punctuation get added automatically?', a: 'Some engines insert basic punctuation and capitalization, but it varies by browser and language. Expect plain run-together text in many cases and tidy it up afterwards.' },
        ],
      }}
    >
      <AudioTool config={audioToolConfigs['speech-to-text']} />
    </ToolPageTemplate>
  );
}
