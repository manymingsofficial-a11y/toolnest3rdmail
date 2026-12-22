import { ToolPageTemplate, buildToolMetadata } from '@/components/tool-page-template';
import { PasswordDecryptor } from '@/components/security/security-tools-extra';

export const metadata = buildToolMetadata(
  'password-decryptor',
  'Password Decryptor',
  'Decrypt AES-GCM encrypted text with a password.'
);

const relatedSlugs = ['password-encryptor', 'password-generator', 'base32-decoder'];

export default function PasswordDecryptorPage() {
  return (
    <ToolPageTemplate
      slug="password-decryptor"
      relatedSlugs={relatedSlugs}
      blurColor="bg-blue-400/20"
      seo={{
        whatIs: `The Password Decryptor is the other half of the Password Encryptor: it takes a Base64 string produced by that tool and turns it back into readable text. The encrypted string contains three parts packed together — the salt, the initialization vector, and the ciphertext. The tool splits them apart, derives the AES-256 key from your password using PBKDF2 with 100,000 rounds (exactly matching the encryptor), and decrypts the message. It also benefits from AES-GCM's built-in tamper detection: if the ciphertext was altered or the password is wrong, decryption fails with a clear error instead of returning garbage. Decryption happens entirely in your browser, so the encrypted text and password are never sent anywhere.`,
        howTo: [
          'Copy the Base64 string you received from the Password Encryptor tool.',
          'Paste it into the "Encrypted Text (Base64)" box.',
          'Enter the same password that was used to encrypt the text.',
          'Click "Decrypt". The original text appears in the "Decrypted Text" box.',
          'Click "Copy" to copy the recovered text.',
        ],
        benefits: [
          { title: 'Tamper detection built in', description: 'AES-GCM does more than hide text — it detects corruption. If the string was modified or truncated, the tool reports a failure rather than showing wrong output.' },
          { title: 'Wrong password means no data', description: 'A mistyped password produces a clean error message, never a half-readable jumble. You immediately know something is wrong instead of trusting bad output.' },
          { title: 'Fully offline operation', description: 'Everything happens in your browser. The encrypted string and the password stay on your device at all times.' },
          { title: 'No setup required', description: 'There is nothing to install or configure. The tool understands any string produced by the matching encryptor on any device.' },
        ],
        faqs: [
          { q: 'I get "Decryption failed" — what is wrong?', a: 'Either the password is not exactly the one used to encrypt, or the Base64 string was truncated or altered during copying. Check for extra spaces, missing characters, or a modified string and try again.' },
          { q: 'Can it decrypt anything else, like a WiFi password or a hash?', a: 'No. It only decrypts Base64 strings produced by this site\'s Password Encryptor tool. It cannot "crack" hashes, passwords, or files encrypted by other software.' },
          { q: 'Why does the tool need the salt and random number?', a: 'They are baked into the encrypted string. The salt ensures the key is derived correctly and the random number (IV) is required by the AES-GCM algorithm to reverse the encryption safely.' },
          { q: 'Is the password I type stored anywhere?', a: 'No. It is used in memory for the key derivation and then discarded. Nothing you paste or type is uploaded, saved, or logged.' },
          { q: 'Can I decrypt text that was encrypted on another device?', a: 'Yes. The encrypted string is self-contained — as long as you have the full string and the correct password, any device with this tool can decrypt it.' },
          { q: 'What if the encrypted text was shared with extra characters added?', a: 'AES-GCM tamper detection will reject it. Ask the sender to re-copy the entire string, making sure nothing was added or removed at either end.' },
        ],
      }}
    >
      <PasswordDecryptor />
    </ToolPageTemplate>
  );
}
