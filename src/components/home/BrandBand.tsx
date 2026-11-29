import Image from "next/image";
import Link from "next/link";

export function BrandBand() {
  return <section className="studio-intro">
    <div className="studio-strip">
      <span lang="ja">日本語への架け橋</span>
      <Link href="/study">Study <span aria-hidden="true">↗</span></Link>
    </div>
    <div className="studio-hero">
      <Image src="/brand/h-bridge-logo.png" width={788} height={174} priority alt="H-Bridge" className="brand-logo-on-light studio-mark" />
        <Image src="/brand/h-bridge-logo-light.png" width={788} height={174} priority alt="H-Bridge" className="brand-logo-on-dark studio-mark" />
        <h2>Your bridge<br />to Japanese</h2>
        <div className="studio-actions"><Link className="cta" href="/study">Study</Link><Link className="cta cta-quiet" href="/review">Review</Link></div>
      <p>Carrying learners from anywhere in the world into real, confident Japanese — from your first kana to N1.</p>
    </div>
  </section>;
}
