import { LockIcon } from "@/components/icons";
import { privacyApproachHref } from "@/data/site";
import type { Dictionary } from "@/i18n/get-dictionary";

export default function PrivacyPromise({ t }: { t: Dictionary["privacy"] }) {
  return (
    <section className="wrap privacy-sec">
      <div className="privacy rv">
        <LockIcon className="ico" color="var(--lam-navy)" />
        <div className="privacy__text">
          <h3 className="h3">{t.title}</h3>
          <p>{t.body}</p>
        </div>
        <a className="tlink" href={privacyApproachHref}>
          {t.link}
        </a>
      </div>
    </section>
  );
}
