import type { Certificate } from "../lib/certificates";
import { CERTIFICATE_PDF } from "../lib/certificates";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const when = (iso: string) => {
  const [y, m] = iso.split("-");
  return `${MONTHS[Number(m) - 1]} ${y}`;
};

/** One line per certificate: its title (opening the PDF page), where and when, and its check. */
export function CertificateList({ certificates }: { certificates: Certificate[] }) {
  return (
    <ul>
      {certificates.map((c) => (
        <li key={`${c.title}-${c.page}`}>
          <a href={`${CERTIFICATE_PDF}#page=${c.page}`}>{c.title}</a>. {c.via},{" "}
          <time dateTime={c.date}>{when(c.date)}</time>.
          {c.verify && (
            <>
              {" "}
              <a href={c.verify} rel="noopener noreferrer" aria-label={`Verify ${c.title}`}>
                Verify
              </a>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
