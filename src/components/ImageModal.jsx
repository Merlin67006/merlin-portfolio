import { useState, useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Image as ImageIcon,
} from 'lucide-react';
import SmartImage from './SmartImage';
import { useAssetExists, useModalBehavior } from '../hooks/usePortfolioHelpers';
import { triggerFileDownload } from '../utils/media';

/**
 * ImageModal
 * Universal preview modal supporting:
 * - Single images & multi-photo galleries (Achievements, Participation)
 * - Certificate image + PDF previews with download & verification links
 */
export default function ImageModal({ modalData, onClose }) {
  const isOpen = Boolean(modalData);
  useModalBehavior(isOpen, onClose);

  const images = modalData?.images?.filter(Boolean) || (modalData?.image ? [modalData.image] : []);
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState('image'); // 'image' | 'pdf'

  const pdfCheck = useAssetExists(modalData?.pdfUrl, 'pdf');

  useEffect(() => {
    setActiveIndex(modalData?.initialIndex || 0);
    setViewMode('image');
  }, [modalData]);

  if (!modalData) return null;

  const currentImage = images[activeIndex] || '';
  const hasMultipleImages = images.length > 1;
  const hasPdf = Boolean(modalData.pdfUrl) && pdfCheck.exists;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={modalData.title || 'Media Preview'}
    >
      <div className="modal-card modal-card--wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-info">
            {modalData.badge && <span className="tag-pill tag-pill--accent">{modalData.badge}</span>}
            <h3 className="modal-title">{modalData.title}</h3>
            {modalData.subtitle && <p className="modal-subtitle">{modalData.subtitle}</p>}
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close preview modal"
          >
            <X size={20} />
          </button>
        </div>

        {(hasPdf || modalData.pdfUrl) && (
          <div className="modal-view-tabs">
            <button
              type="button"
              className={`filter-btn ${viewMode === 'image' ? 'is-active' : ''}`}
              onClick={() => setViewMode('image')}
            >
              <ImageIcon size={15} /> Image Preview
            </button>
            <button
              type="button"
              className={`filter-btn ${viewMode === 'pdf' ? 'is-active' : ''}`}
              onClick={() => setViewMode('pdf')}
            >
              <FileText size={15} /> PDF Document
            </button>
          </div>
        )}

        <div className="modal-media-stage">
          {viewMode === 'pdf' ? (
            hasPdf ? (
              <iframe
                src={modalData.pdfUrl}
                title={`${modalData.title} PDF`}
                className="modal-pdf-frame"
              />
            ) : (
              <div className="modal-pdf-empty">
                <FileText size={36} strokeWidth={1.5} />
                <h4>PDF File Not Uploaded Yet</h4>
                <p>
                  Place the original certificate PDF at <code>public{modalData.pdfUrl}</code> to
                  preview and download it directly here.
                </p>
              </div>
            )
          ) : (
            <div className="modal-image-wrapper">
              <SmartImage
                src={currentImage}
                alt={modalData.title}
                placeholderTitle={modalData.title}
                placeholderHint={
                  currentImage
                    ? `Add image at public${currentImage}`
                    : 'Add an image path in the corresponding data file'
                }
                className="modal-smart-image"
              />

              {hasMultipleImages && (
                <>
                  <button
                    type="button"
                    className="gallery-nav-btn gallery-nav-btn--prev"
                    onClick={handlePrev}
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className="gallery-nav-btn gallery-nav-btn--next"
                    onClick={handleNext}
                    aria-label="Next image"
                  >
                    <ChevronRight size={20} />
                  </button>
                  <span className="gallery-counter">
                    {activeIndex + 1} / {images.length}
                  </span>
                </>
              )}
            </div>
          )}
        </div>

        {(modalData.description || modalData.meta?.length > 0) && (
          <div className="modal-details-body">
            {modalData.meta?.length > 0 && (
              <div className="modal-meta-row">
                {modalData.meta.map((item) => (
                  <div key={item.label} className="modal-meta-item">
                    <span className="modal-meta-label">{item.label}</span>
                    <span className="modal-meta-value">{item.value}</span>
                  </div>
                ))}
              </div>
            )}
            {modalData.description && <p className="modal-description">{modalData.description}</p>}
          </div>
        )}

        <div className="modal-footer-actions">
          {hasPdf && (
            <>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  triggerFileDownload(
                    modalData.pdfUrl,
                    `${(modalData.title || 'certificate').replace(/\s+/g, '_')}.pdf`
                  )
                }
              >
                <Download size={16} /> Download Original PDF
              </button>
              <a
                href={modalData.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <ExternalLink size={16} /> Open PDF in New Tab
              </a>
            </>
          )}
          {!hasPdf && currentImage && (
            <a
              href={currentImage}
              download
              className="btn btn-secondary"
              onClick={(e) => {
                // Prevent downloading SPA HTML if image doesn't exist
                if (currentImage.startsWith('/')) {
                  e.preventDefault();
                  fetch(currentImage, { method: 'HEAD' })
                    .then((res) => {
                      const ct = res.headers.get('content-type') || '';
                      if (res.ok && ct.startsWith('image/')) {
                        triggerFileDownload(currentImage);
                      } else {
                        alert(
                          `No image file found yet at public${currentImage}. Upload your image there to download it.`
                        );
                      }
                    })
                    .catch(() => {});
                }
              }}
            >
              <Download size={16} /> Download Image
            </a>
          )}
          {modalData.externalLink && (
            <a
              href={modalData.externalLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <ExternalLink size={16} /> View Verification / Proof
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
