import Link from "next/link";
import { Fragment } from "react";
import { PinIcon } from "@/components/icons";
import {
  branches,
  directionsLink,
  mapEmbedLink,
  site,
} from "@/content/site";
import styles from "./Locations.module.css";

// Shows one card, its opening hours and a map for every branch listed in
// src/content/site.ts. There is one branch today; adding a second one there
// is all it takes to show it here.
export default function Locations() {
  return (
    <section id="locations" className={styles.locations}>
      <div className="container section">
        <div className="section-head">
          <div className="section-head-text">
            <span className="eyebrow">Locations and hours</span>
            <h2 className="section-title">Find us in Addis Ababa</h2>
          </div>
        </div>

        <div className={styles.grid}>
          {branches.map((branch) => {
            const phone = branch.phone || site.phone;

            return (
              <Fragment key={branch.name}>
                <article className={styles.branch}>
                  <div className={styles.branchPhoto}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={branch.photo} alt={branch.photoAlt} />
                  </div>
                  <div className={styles.branchBody}>
                    <h3 className={styles.branchName}>{branch.name}</h3>
                    <div className={styles.details}>
                      <div>
                        <PinIcon />
                        <span>{branch.address}</span>
                      </div>
                      <div>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8A4016" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
                        </svg>
                        {phone ? (
                          <a href={`tel:${phone}`}>{phone}</a>
                        ) : (
                          <span>[Phone number]</span>
                        )}
                      </div>
                    </div>
                    <div className={styles.branchActions}>
                      <a
                        href={directionsLink(branch)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-dark"
                      >
                        Get directions
                      </a>
                      {phone && (
                        <a href={`tel:${phone}`} className="btn btn-sm btn-outline">
                          Call
                        </a>
                      )}
                      <Link href="/menu" className={styles.branchMenu}>
                        See the menu
                      </Link>
                    </div>
                  </div>
                </article>

                <div className={styles.hours}>
                  <h3>
                    Opening hours
                    {branches.length > 1 && ` · ${branch.name}`}
                  </h3>
                  <table>
                    <tbody>
                      {branch.hours.map((row) => (
                        <tr key={row.days}>
                          <th scope="row">{row.days}</th>
                          <td>{row.hours}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <iframe
                    title={`Map of the ${branch.name} branch`}
                    src={mapEmbedLink(branch)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className={styles.map}
                  />
                </div>
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
