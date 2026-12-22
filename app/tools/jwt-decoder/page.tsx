import { ToolPageTemplate, buildToolMetadata } from '@/components/tool-page-template';
import { JwtDecoder } from '@/components/dev/dev-tools-extra';

export const metadata = buildToolMetadata(
  'jwt-decoder',
  'JWT Decoder',
  'Decode JWT tokens and inspect header and payload.'
);

const relatedSlugs = ['jwt-encoder', 'json-formatter', 'base64-encoder'];

export default function JwtDecoderPage() {
  return (
    <ToolPageTemplate
      slug="jwt-decoder"
      relatedSlugs={relatedSlugs}
      blurColor="bg-indigo-400/20"
      seo={{
        whatIs: `A JSON Web Token (JWT) is the small text string many websites hand to your browser after you log in. It looks like random characters, but it is really three chunks of Base64url-encoded JSON separated by dots: a header describing the signing method, a payload carrying the claims (like your user ID and expiry time), and a signature. This decoder splits the token apart and pretty-prints the header and payload as readable JSON as you type — no button press needed. It is handy for debugging authentication, checking when a token expires, or seeing exactly what data an API is storing about a session. Important: decoding is not verification. Anyone can read a JWT's contents, and this tool deliberately shows them — the signature is what proves authenticity, and checking it requires the server's secret key.`,
        howTo: [
          'Copy the JWT you want to inspect — the long string with two dots in the middle.',
          'Paste it into the "JWT Token" box. The header and payload appear immediately, no button needed.',
          'Read the header to see the signing algorithm (for example HS256 or RS256).',
          'Read the payload to see the claims: subject, issuer, and the "exp" timestamp showing when it expires.',
          'Click "Copy" under the payload to grab it as formatted JSON.',
        ],
        benefits: [
          { title: 'Live decoding as you type', description: 'The token is parsed the moment you paste it. There is no submit step, so you can edit or swap tokens and see results instantly.' },
          { title: 'Formatted, readable JSON', description: 'The decoded header and payload are pretty-printed with indentation instead of the single squeezed line you get from a console, making claims easy to scan.' },
          { title: 'Honest error messages', description: 'If the string is not a valid JWT, the tool says so directly instead of guessing. Tokens without the expected dot structure are rejected with a clear message.' },
          { title: 'Tokens stay on your machine', description: 'Decoding happens in your browser. Real session tokens sometimes contain private data, and pasting them here never sends them to a server.' },
        ],
        faqs: [
          { q: 'Does this tool verify the token\'s signature?', a: 'No. It decodes and displays the contents only. Verifying the signature requires the secret or public key belonging to the service that issued the token, which you should never paste into a web page.' },
          { q: 'Is it safe to paste a real, live token here?', a: 'The token is processed in your browser only, but a decoded JWT contains no secrets anyway — its contents were always readable. Still, avoid sharing live tokens, because anyone holding one may be able to use it.' },
          { q: 'Why does my token show an error?', a: 'The most common causes are a copied token with missing or extra characters, a string that is not a JWT at all, or a token with an encrypted (JWE) payload rather than a plain JSON one.' },
          { q: 'What does the "exp" field mean?', a: 'It is a Unix timestamp (seconds since 1970) after which the token is considered expired. You can convert it to a readable date with the Timestamp Converter tool.' },
          { q: 'Can it decode other things, like base64 strings or OAuth IDs?', a: 'It is built specifically for tokens with the JWT structure of header, payload, and signature separated by dots. For plain Base64 text, use the Base64 Encoder tool instead.' },
          { q: 'Why is part of the payload cut off or unreadable?', a: 'Some tokens use compression or non-standard claim formats. The tool expects the standard JSON-in-Base64url layout defined by the JWT specification.' },
        ],
      }}
    >
      <JwtDecoder />
    </ToolPageTemplate>
  );
}
