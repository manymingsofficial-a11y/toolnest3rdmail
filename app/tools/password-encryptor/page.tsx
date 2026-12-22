import { ToolPageTemplate, buildToolMetadata } from '@/components/tool-page-template';
import { PasswordEncryptor } from '@/components/security/security-tools-extra';

export const metadata = buildToolMetadata(
  'password-encryptor',
  'Password Encryptor',
  'Encrypt text with AES-GCM and a password.'
);

const relatedSlugs = ['password-decryptor', 'password-generator', 'base32-encoder'];

export default function PasswordEncryptorPage() {
  return (
    <ToolPageTemplate
      slug="password-encryptor"
      relatedSlugs={relatedSlugs}
      blurColor="bg-cyan-400/20"
      seo={{
        whatIs: `The Password Encryptor turns readable text into scrambled ciphertext that only someone with your password can open. It uses the AES-GCM cipher with a 256-bit key, the same algorithm trusted by banks and messaging apps, and derives the key from your password using PBKDF2 with 100,000 hashing rounds and a random salt. Every encryption also uses a fresh random number (an initialization vector), so encrypting the same text twice with the same password produces two completely different outputs. The result is a Base64 string containing the salt, the random number, and the ciphertext together — which is why it is long and unreadable. To read the text again, paste that string into the Password Decryptor with the same password.`,
        howTo: [
          'Type or paste the text you want to hide into the "Text to Encrypt" box.',
          'Enter an encryption password below it. A longer password is stronger — a short one can be guessed.',
          'Click "Encrypt". The encrypted output appears as a Base64 string.',
          'Click "Copy" to copy the encrypted string and store or share it.',
          'To read it again, use the Password Decryptor tool with the exact same password.',
        ],
        benefits: [
          { title: 'Real AES-GCM encryption', description: 'This is genuine cryptography performed by your browser\'s built-in security engine, not an obfuscation trick. Without the password, the output cannot be turned back into readable text.' },
          { title: 'Random salt every time', description: 'A fresh random salt is generated for every encryption, so identical text encrypted twice never looks the same and precomputed password lists are useless against the output.' },
          { title: 'Nothing leaves your device', description: 'The encryption runs inside your browser tab. Your text and password are never uploaded, logged, or seen by any server.' },
          { title: 'Pairs with the decryptor', description: 'The encrypted output carries its own salt and random number, so the matching Password Decryptor tool can recover the text from just the string and your password.' },
        ],
        faqs: [
          { q: 'Is this the same as encrypting a file?', a: 'No. This tool encrypts text you type or paste, not files. The output is a Base64 text string you can store in a note, email, or password manager.' },
          { q: 'What happens if I forget the password?', a: 'The text cannot be recovered. AES-GCM with a derived key means there is no backdoor — without the exact password, the encrypted string is unreadable to everyone, including us.' },
          { q: 'Can someone with the encrypted string read my text?', a: 'Not without your password. The string includes the salt and random number needed for decryption, but those are not secret — only the password matters.' },
          { q: 'Why is the output so long?', a: 'It bundles the 16-byte salt, the 12-byte random number, and the encrypted text together, then encodes everything as Base64. Short input produces roughly 40+ characters of output.' },
          { q: 'Does encrypting the same text twice give the same result?', a: 'No. A new random salt and number are used each time, so the outputs differ completely even though both decrypt to the same text.' },
          { q: 'Is it safe for very sensitive data?', a: 'It uses strong, standard cryptography, but the weakest link is always your password. For critical secrets, use a dedicated password manager and never reuse a guessable password here.' },
        ],
      }}
    >
      <PasswordEncryptor />
    </ToolPageTemplate>
  );
}
