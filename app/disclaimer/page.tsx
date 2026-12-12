import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_NAME } from '@/lib/seo';

export const metadata: Metadata = {
  title: `Disclaimer | ${SITE_NAME}`,
  description: 'Informational disclaimer for ToolNest — accuracy of tool results, no professional advice, and limitations of liability.',
  alternates: { canonical: '/disclaimer' },
};

export default function DisclaimerPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Disclaimer</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated: December 12, 2026</p>
      </header>
      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold">General information only</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            All tools and articles on ToolNest are provided for general informational and utility purposes only. While we aim to keep every tool accurate and up to date, we make no warranties or guarantees about the completeness, reliability, or suitability of any output produced by the tools on this site.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">No professional advice</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Calculators (financial, health, unit, and date tools) provide estimates based on the numbers you enter and standard formulas. They do not constitute financial, medical, legal, or tax advice. Always verify important results with a qualified professional before making decisions that could affect your money, health, or legal standing.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Generated tool outputs</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Some tools on ToolNest generate suggestions from predefined templates and rules running in your browser. Their output is not reviewed by a human before you see it. Treat generated text, titles, descriptions, and markup as starting points that you should review and edit before using them.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Results depend on your input</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Tool output is only as good as the input provided. Conversions, generated code, formatted files, and generated schema markup should be tested before being used in production systems. We are not responsible for data loss, incorrect conversions, or damage resulting from reliance on tool output.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">External links</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Some pages link to third-party websites and services. We do not control those sites and are not responsible for their content, availability, or privacy practices.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Limitation of liability</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            To the maximum extent permitted by law, ToolNest is not liable for any direct or indirect loss or damage arising from the use of, or inability to use, this website or its tools.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            If you have questions about this disclaimer, please use the form on our{' '}
            <Link href="/contact" className="text-primary underline underline-offset-4 hover:text-primary/80">
              contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
