import { Calendar, Download, ExternalLink, FileText, Upload } from 'lucide-react';
import { personalData } from '../data/personalData';
import { triggerFileDownload } from '../utils/media';
import SectionTitle from './SectionTitle';

export default function Resume({ resumeExists, resumeLoading, onNotify }) {
  const { filePath, fileName, lastUpdated } = personalData.resume;

  const handleDownload = () => {
    if (resumeExists) {
      triggerFileDownload(filePath, fileName);
    } else if (onNotify) {
      onNotify(
        'Upload your resume PDF to public/documents/resume.pdf to enable direct downloading.'
      );
    }
  };

  const handleOpenNewTab = (e) => {
    if (!resumeExists) {
      e.preventDefault();
      if (onNotify) {
        onNotify(
          'Resume PDF not found yet. Place your file at public/documents/resume.pdf.'
        );
      }
    }
  };

  return (
    <section id="resume" className="section section--alt">
      <div className="container">
        <SectionTitle
          eyebrow="10 / Curriculum Vitae"
          title="My Resume"
          subtitle="View my resume inline or download the latest PDF copy."
        />

        <div className="surface-card resume-preview-card reveal">
          <div className="resume-card-toolbar">
            <div className="resume-meta-group">
              <div className="icon-badge">
                <FileText size={20} />
              </div>
              <div>
                <h3 className="resume-doc-title">{personalData.name} — Resume</h3>
                <p className="resume-updated-note">
                  <Calendar size={13} /> Last Updated: <span>{lastUpdated}</span>
                </p>
              </div>
            </div>

            <div className="resume-actions">
              <button type="button" className="btn btn-primary" onClick={handleDownload}>
                <Download size={16} /> Download Resume
              </button>

              <a
                href={filePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                onClick={handleOpenNewTab}
              >
                <ExternalLink size={16} /> Open in New Tab
              </a>
            </div>
          </div>

          <div className="resume-viewer-shell">
            {resumeLoading ? (
              <div className="resume-placeholder">
                <FileText size={36} strokeWidth={1.5} />
                <p>Checking for resume document...</p>
              </div>
            ) : resumeExists ? (
              <iframe
                src={`${filePath}#view=FitH`}
                title={`${personalData.name} Resume PDF`}
                className="resume-pdf-iframe"
              />
            ) : (
              <div className="resume-placeholder">
                <div className="resume-placeholder-icon">
                  <Upload size={30} strokeWidth={1.6} />
                </div>
                <h4>Resume PDF Ready for Upload</h4>
                <p>
                  To activate the live embedded PDF viewer and download button, add your resume
                  file at:
                </p>
                <code className="resume-path-code">public/documents/resume.pdf</code>
                <p className="resume-placeholder-sub">
                  After placing the file there, you can also update the{' '}
                  <code>lastUpdated</code> date in <code>src/data/personalData.js</code>.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
