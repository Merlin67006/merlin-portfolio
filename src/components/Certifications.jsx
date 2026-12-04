import { useMemo, useState } from 'react';
import {
  Award,
  Download,
  ExternalLink,
  Eye,
  FileBadge2,
  Search,
  X,
} from 'lucide-react';
import { certificationCategories, certificationsList } from '../data/certifications';
import { checkAssetExists, triggerFileDownload } from '../utils/media';
import SectionTitle from './SectionTitle';
import SmartImage from './SmartImage';

const INITIAL_VISIBLE_LIMIT = 9;

export default function Certifications({ onOpenModal, onNotify }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const filteredCerts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return certificationsList.filter((cert) => {
      const matchesCategory =
        activeCategory === 'All' ||
        cert.category === activeCategory ||
        cert.tags?.includes(activeCategory);

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        cert.title.toLowerCase().includes(query) ||
        cert.organization.toLowerCase().includes(query) ||
        (cert.credentialId && cert.credentialId.toLowerCase().includes(query)) ||
        cert.category.toLowerCase().includes(query)
      );
    });
  }, [activeCategory, searchQuery]);

  const visibleCerts = showAll
    ? filteredCerts
    : filteredCerts.slice(0, INITIAL_VISIBLE_LIMIT);

  const openCertificateModal = (cert) => {
    onOpenModal({
      badge: cert.category,
      title: cert.title,
      subtitle: `${cert.organization} · ${cert.issueDate}`,
      image: cert.image,
      pdfUrl: cert.pdfUrl,
      description: cert.description,
      externalLink: cert.verificationUrl,
      meta: [
        { label: 'Organization', value: cert.organization },
        { label: 'Issue Date', value: cert.issueDate },
        ...(cert.credentialId ? [{ label: 'Credential ID', value: cert.credentialId }] : []),
      ],
    });
  };

  const handleDirectDownload = async (cert) => {
    if (cert.pdfUrl) {
      const pdfOk = await checkAssetExists(cert.pdfUrl, 'pdf');
      if (pdfOk) {
        triggerFileDownload(cert.pdfUrl, `${cert.title.replace(/\s+/g, '_')}.pdf`);
        return;
      }
    }

    if (cert.image) {
      const imgOk = await checkAssetExists(cert.image, 'image');
      if (imgOk) {
        triggerFileDownload(cert.image);
        return;
      }
    }

    if (onNotify) {
      onNotify(
        `Certificate file not uploaded yet. Add an image at public${cert.image || '/images/certificates/...'} or PDF at public${cert.pdfUrl || '/documents/certificates/...'}.`
      );
    }
  };

  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="09 / Verified Learning"
          title="Certifications"
          subtitle="Technical credentials, Red Hat administration, Infosys Springboard tracks, and Java certifications."
        />

        <div className="cert-controls reveal">
          <div className="search-input-wrap">
            <Search size={17} className="search-icon" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowAll(false);
              }}
              placeholder="Search certificates by title, Infosys, Java, Red Hat..."
              className="search-input"
              aria-label="Search certifications"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear certificate search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="cert-count-badge">
            <Award size={15} />
            <span>
              Showing {visibleCerts.length} of {filteredCerts.length} certificate
              {filteredCerts.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>

        <div className="filter-bar reveal" role="group" aria-label="Filter certifications by platform or topic">
          {certificationCategories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-btn ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => {
                setActiveCategory(category);
                setShowAll(false);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredCerts.length === 0 ? (
          <div className="empty-state surface-card">
            <p>
              No certificates match your current filter or search. Try clearing the search or
              adding new entries in <code>src/data/certifications.js</code>.
            </p>
          </div>
        ) : (
          <>
            <div className="certs-grid">
              {visibleCerts.map((cert) => (
                <article key={cert.id} className="surface-card cert-card reveal">
                  <div className="cert-thumb-wrap">
                    <SmartImage
                      src={cert.image}
                      alt={cert.title}
                      placeholderTitle={cert.category}
                      placeholderHint={
                        cert.image
                          ? `Add image at public${cert.image}`
                          : 'Add image or PDF path in src/data/certifications.js'
                      }
                      icon={FileBadge2}
                      aspectRatio="16 / 10"
                      onClick={() => openCertificateModal(cert)}
                    />
                    <span className="cert-category-pill">{cert.category}</span>
                  </div>

                  <div className="cert-card-body">
                    <h3 className="cert-title">{cert.title}</h3>
                    <p className="cert-org">{cert.organization}</p>

                    <div className="cert-meta-list">
                      <span>Issued: {cert.issueDate}</span>
                      {cert.credentialId && <span>ID: {cert.credentialId}</span>}
                    </div>

                    <div className="cert-card-actions">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => openCertificateModal(cert)}
                      >
                        <Eye size={14} /> Preview
                      </button>

                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleDirectDownload(cert)}
                        title="Open or download original certificate"
                      >
                        <Download size={14} /> Original
                      </button>

                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="icon-link-btn"
                          title="Verify Credential"
                          aria-label={`Verify ${cert.title}`}
                        >
                          <ExternalLink size={15} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredCerts.length > INITIAL_VISIBLE_LIMIT && (
              <div className="certs-show-more">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowAll((prev) => !prev)}
                >
                  {showAll
                    ? 'Show Fewer Certificates'
                    : `Show All ${filteredCerts.length} Certificates`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
