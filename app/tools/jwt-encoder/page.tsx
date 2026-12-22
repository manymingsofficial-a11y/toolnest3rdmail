import { ToolPageTemplate, buildToolMetadata } from '@/components/tool-page-template';
import { JwtEncoder } from '@/components/dev/dev-tools-extra';

export const metadata = buildToolMetadata(
  'jwt-encoder',
  'JWT Encoder',
  'Create JWT tokens from header and payload JSON.'
);

const relatedSlugs = ['jwt-decoder', 'json-formatter', 'base64-encoder'];

export default function JwtEncoderPage() {
  return (
    <ToolPageTemplate
      slug="jwt-encoder"
      relatedSlugs={relatedSlugs}
      blurColor="bg-purple-400/20"
      seo={{
        whatIs: `This tool builds a JSON Web Token from the parts you provide. You edit the header and payload as plain JSON, optionally type a secret, and the tool assembles a real JWT: both JSON objects are encoded as Base64url and joined with a dot. If you supply a secret, the tool signs the token with HMAC-SHA256 using your browser's cryptography engine, producing a genuine three-part token whose signature matches what a server using the same secret would calculate. It is aimed at developers who need test tokens for local work — for example, creating a payload with a chosen expiry to check how an application behaves. Tokens made here are for testing and learning: nothing is sent to a server, but also nothing stops you from making a token whose claims are not true, which is exactly why servers verify signatures against their own keys.`,
        howTo: [
          'Edit the header JSON on the left. It starts with {"alg": "HS256", "typ": "JWT"}.',
          'Edit the payload JSON on the right to hold the claims you want, such as "sub", "name", or an "exp" timestamp.',
          'Optionally type a secret. Leaving it empty produces an unsigned token with an empty signature.',
          'Click "Encode JWT". The finished token appears below.',
          'Copy the token and paste it into your application, or inspect it with the JWT Decoder tool.',
        ],
        benefits: [
          { title: 'Real HMAC-SHA256 signatures', description: 'With a secret entered, the signature is computed with genuine Web Crypto — the resulting token is structurally identical to one issued by a real server using the same secret.' },
          { title: 'Sensible defaults', description: 'The header and payload start pre-filled with a typical HS256 token, so you can create a working example immediately and then change only what you need.' },
          { title: 'Useful JSON errors', description: 'If either JSON block has a syntax error, the parser\'s message is shown, pointing you to the exact problem instead of failing silently.' },
          { title: 'Everything stays local', description: 'Your header, payload, and signing secret never leave the browser tab. Nothing is transmitted, stored, or logged.' },
        ],
        faqs: [
          { q: 'Can I use the tokens this creates to log in to a real website?', a: 'No, and this tool is not for that. A token is only accepted when its signature verifies against the server\'s own secret key, which only the issuing service knows.' },
          { q: 'What happens if I leave the secret empty?', a: 'You get a token with an empty signature section after the last dot. It decodes normally with the JWT Decoder but no server should ever accept it, since the "alg" header would still claim HS256.' },
          { q: 'Does it support RS256 or other asymmetric algorithms?', a: 'No. The signing engine implements HMAC with SHA-256 only, which matches the default header the tool starts with. Manually changing "alg" to another value will not change how the signature is computed.' },
          { q: 'Why does my token end with a dot and nothing after it?', a: 'That is the empty signature of an unsigned token. Enter a secret and encode again to get a complete three-part token.' },
          { q: 'What should I put in the "exp" claim?', a: 'It is a Unix timestamp in seconds. Use the Timestamp Converter tool to turn a date into that number, then paste it into your payload.' },
          { q: 'Is typing a real production secret here risky?', a: 'The tool never sends it anywhere, but secrets should stay in your team\'s secure storage. For production work, sign tokens inside your own backend instead of a browser page.' },
        ],
      }}
    >
      <JwtEncoder />
    </ToolPageTemplate>
  );
}
