import Image from "next/image";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import {
  businessAddress,
  businessPhoneDisplay,
  businessPhoneHref,
  contactEmail,
} from "@/lib/site";

const { streetAddress, addressLocality, addressRegion, postalCode } =
  businessAddress;

export function SiteFooter() {
  return (
    <footer className="pat-site-foot">
      <div className="pat-wrap">
        <div className="pat-foot-top">
          <div className="pat-foot-display">
            Free your <span>evenings.</span>
            <br />
            Free your <span>weekends.</span>
          </div>
          <div className="pat-foot-logo">
            <Image
              src="/pacific-ai-tech/img/logo-pine.png"
              alt="Pacific AI Tech"
              width={225}
              height={512}
            />
          </div>
        </div>
        <Separator className="pat-foot-rule" />
        <div className="pat-foot-colophon">
          <div className="pat-foot-note">
            <h2>Address</h2>
            <address>
              {streetAddress}, {addressLocality}, {addressRegion} {postalCode}
            </address>
          </div>
          <div className="pat-foot-contact">
            <h2>Contact</h2>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            <a href={businessPhoneHref}>{businessPhoneDisplay}</a>
          </div>
          <div className="pat-foot-region">
            <h2>Region</h2>
            <p>Virtual in Oregon, Washington &amp; Idaho · on-site in Greater Portland and nearby communities</p>
          </div>
        </div>
        <div className="pat-foot-bottom">
          <p>© 2026 Pacific AI Tech LLC · Portland, OR · v 26.08 · built on a porch</p>
          <nav aria-label="Company and legal">
            <Link href="/services">Services</Link>
            <Link href="/portland-ai-consultant">Portland</Link>
            <Link href="/oregon-washington-ai-consulting">Oregon &amp; Washington</Link>
            <Link href="/idaho-ai-consulting">Idaho</Link>
            <Link href="/case-studies">Case studies</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/about">About</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
