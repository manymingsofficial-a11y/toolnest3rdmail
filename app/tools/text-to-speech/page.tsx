import { ToolPageTemplate, buildToolMetadata } from '@/components/tool-page-template';
import { AudioTool } from '@/components/audio/audio-tool';
import { audioToolConfigs } from '@/lib/audio-configs';

export const metadata = buildToolMetadata(
  'text-to-speech',
  'Text to Speech',
  'Convert written text into natural-sounding speech.'
);

const relatedSlugs = ['speech-to-text', 'voice-recorder', 'ai-writing-assistant'];

export default function TextToSpeechPage() {
  return (
    <ToolPageTemplate
      slug="text-to-speech"
      relatedSlugs={relatedSlugs}
      blurColor="bg-emerald-400/20"
      seo={{
        whatIs: `The Text to Speech tool reads typed or pasted text aloud using the speech engine already built into your operating system — there is no separate voice model to download and nothing is sent to a cloud service. You type in the text box, choose a speaking rate from 0.25x (slow, for careful listening) up to 4x, and adjust volume from half to triple the normal level. Click "Speak" and the voice begins immediately through your device's normal audio output. Because the voices come from your own system, what you hear depends on your device and its language settings: a Windows PC, an iPhone, and an Android tablet each offer different voices. One honest limitation: the tool plays the speech aloud, it does not currently save it as an audio file you can download.`,
        howTo: [
          'Type or paste the text you want to hear into the "Text to Speak" box. A character count is shown below it.',
          'Set the speed slider if you want it slower or faster than normal speech.',
          'Set the volume slider to raise or lower the playback level.',
          'Click "Speak". The text is read aloud right away.',
          'Let it finish — a notification confirms when playback completes — or clear the box to start over.',
        ],
        benefits: [
          { title: 'Instant, no sign-up', description: 'There is no queue, account, or per-character limit. Paste text and hear it the same second, as many times as you like.' },
          { title: 'Control over pace and loudness', description: 'Slow the voice down to 0.25x for proofreading or learning pronunciation, or speed it up to skim long text at up to 4x.' },
          { title: 'Complete privacy', description: 'Your text never leaves the device. The browser\'s local speech engine does the reading, so even confidential text stays with you.' },
          { title: 'No downloads or accounts', description: 'The tool uses what your browser and operating system already provide, so there is nothing to install and no voice packs to manage.' },
        ],
        faqs: [
          { q: 'Can I download the speech as an MP3 file?', a: 'Not in the current version. The tool plays the audio through your device; it does not record the output to a file. Screen-recording tools are the usual workaround for capturing it.' },
          { q: 'Why do I hear a different voice than my friend?', a: 'The voices come from your own device\'s operating system, and each platform ships different ones. The tool has no voice picker in the current version — it uses your system\'s default voice.' },
          { q: 'Does it work in every browser?', a: 'It works wherever the browser supports the Web Speech synthesis standard, which covers current versions of Chrome, Edge, Safari, and Firefox. Very old browsers may not support it.' },
          { q: 'What do the speed and volume numbers mean?', a: 'Speed 1.00x is normal speaking pace; 0.25x is a quarter speed and 4x is four times faster. Volume 1.0 is your device\'s normal level, adjustable from 0.5 up to 3.0.' },
          { q: 'Is there a limit on how much text I can use?', a: 'There is no hard limit imposed by the tool, but extremely long texts can take a while to play through and some system speech engines handle very long strings imperfectly. Shorter chunks work best.' },
          { q: 'Does my text get sent anywhere?', a: 'No. Unlike some services, the reading is done by your device itself. Nothing you type is uploaded to any server.' },
        ],
      }}
    >
      <AudioTool config={audioToolConfigs['text-to-speech']} />
    </ToolPageTemplate>
  );
}
