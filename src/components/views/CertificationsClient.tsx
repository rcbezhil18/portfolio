"use client";

import { useEffect, useState } from "react";
import { Copy, Download, ExternalLink, FileText } from "lucide-react";
import { getCertifications, type Certificate } from "@/lib/supabase";
import { CURATED_CERTIFICATES } from "@/data/curated-v1-seed";
import Lightbox from "@/components/ui/Lightbox";
import { useToast } from "@/components/ui/ToastProvider";
import PageHead from "@/components/motion/PageHead";
import { Reveal, Shot } from "@/components/motion/Reveal";

const isPicture = (url?: string) => Boolean(url) && !url!.toLowerCase().endsWith(".pdf");

export default function CertificationsClient({
  initialCerts = CURATED_CERTIFICATES,
}: {
  initialCerts?: Certificate[];
}) {
  const [certs, setCerts] = useState<Certificate[]>(initialCerts);
  const [viewing, setViewing] = useState<number | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    let active = true;
    getCertifications().then((data) => {
      if (active) setCerts(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const copyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      showToast(`Copied credential ID: ${id}`, "success");
    } catch {
      showToast("Copy unavailable in this browser", "error");
    }
  };

  const pictures = certs.filter((c) => isPicture(c.previewUrl));

  return (
    <>
      <PageHead
        title="Certifications"
        lede="Exams, courses and my internship. Open any certificate to read it, or check it on the issuer's own site."
      />
      <div className="wrap certs">
        {certs.map((cert, i) => {
          const at = pictures.indexOf(cert);
          return (
            <article key={cert.id}>
              {at >= 0 ? (
                <button
                  type="button"
                  className="tile"
                  data-cursor="Open"
                  data-thumb={at}
                  aria-label={`View ${cert.title}`}
                  onClick={() => setViewing(at)}
                >
                  <Shot look="stairs" src={cert.previewUrl} alt={`${cert.title}, ${cert.issuer}`} delay={(i % 2) * 90} eager={i < 2} />
                </button>
              ) : (
                <a href={cert.downloadUrl} target="_blank" rel="noopener noreferrer" className="tile cert-pdf">
                  <FileText aria-hidden="true" />
                  <span>{cert.issuer}</span>
                </a>
              )}
              <Reveal className="cert-text">
                <h2 className="display d4">{cert.title}</h2>
                <p>
                  {cert.issuer}. {cert.date}
                  {cert.scoreOrLevel ? `. ${cert.scoreOrLevel}` : ""}
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                  <a href={cert.downloadUrl} target="_blank" rel="noopener noreferrer" className="tl tl-on">
                    <Download aria-hidden="true" /> Original
                  </a>
                  {cert.verifyUrl && cert.verifyUrl !== cert.downloadUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tl tl-on"
                      aria-label={`Verify ${cert.title}`}
                    >
                      <ExternalLink aria-hidden="true" /> Verify
                    </a>
                  )}
                  {cert.credentialId && (
                    <button type="button" className="tl" onClick={() => void copyId(cert.credentialId!)}>
                      <Copy aria-hidden="true" /> Copy ID
                    </button>
                  )}
                </div>
              </Reveal>
            </article>
          );
        })}
      </div>

      {viewing !== null && (
        <Lightbox
          items={pictures.map((c) => ({ src: c.previewUrl, title: `${c.title}, ${c.issuer}` }))}
          index={viewing}
          onIndex={setViewing}
          onClose={() => setViewing(null)}
        />
      )}
    </>
  );
}
