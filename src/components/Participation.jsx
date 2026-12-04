import { useState } from 'react';
import { Calendar, ExternalLink, FileCheck2, Images } from 'lucide-react';
import { participationCategories, participationList } from '../data/participation';
import SectionTitle from './SectionTitle';
import SmartImage from './SmartImage';

export default function Participation({ onOpenModal }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredEvents =
    selectedCategory === 'All'
      ? participationList
      : participationList.filter((item) => item.category === selectedCategory);

  const openPhotoGallery = (item, initialIndex = 0) => {
    const galleryImages = [...(item.photos || [])];
    if (item.certificateImage) {
      galleryImages.push(item.certificateImage);
    }

    onOpenModal({
      badge: item.category,
      title: item.eventName,
      subtitle: `${item.institution} · ${item.date}`,
      images: galleryImages,
      initialIndex,
      description: item.description,
      externalLink: item.externalLink,
      meta: [
        { label: 'Role', value: item.role },
        { label: 'Institution', value: item.institution },
        { label: 'Category', value: item.category },
      ],
    });
  };

  return (
    <section id="participation" className="section section--alt">
      <div className="container">
        <SectionTitle
          eyebrow="08 / Community & Experience"
          title="Participation & Events"
          subtitle="Hackathons, paper presentations, expos, workshops, and technical symposiums attended."
        />

        <div className="filter-bar reveal" role="group" aria-label="Filter participation by category">
          {participationCategories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-btn ${selectedCategory === category ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredEvents.length === 0 ? (
          <div className="empty-state surface-card">
            <p>
              No entries in <strong>{selectedCategory}</strong> yet. Add entries under this
              category in <code>src/data/participation.js</code>.
            </p>
          </div>
        ) : (
          <div className="participation-grid">
            {filteredEvents.map((item) => {
              const coverPhoto = item.photos?.[0] || item.certificateImage || '';
              const totalMedia =
                (item.photos?.length || 0) + (item.certificateImage ? 1 : 0);

              return (
                <article key={item.id} className="surface-card participation-card reveal">
                  <div className="participation-media">
                    <SmartImage
                      src={coverPhoto}
                      alt={item.eventName}
                      placeholderTitle={item.eventName}
                      placeholderHint={
                        coverPhoto ? `Add event photo at public${coverPhoto}` : ''
                      }
                      icon={Images}
                      aspectRatio="16 / 10"
                      onClick={() => openPhotoGallery(item, 0)}
                    />
                    {totalMedia > 1 && (
                      <span className="media-count-badge">
                        <Images size={13} /> {totalMedia} items
                      </span>
                    )}
                  </div>

                  <div className="participation-body">
                    <div className="card-top-meta">
                      <span className="tag-pill tag-pill--accent">{item.category}</span>
                      <span className="meta-chip">
                        <Calendar size={13} /> {item.date}
                      </span>
                    </div>

                    <h3 className="card-title">{item.eventName}</h3>
                    <p className="participation-inst">{item.institution}</p>
                    <p className="participation-role">
                      <strong>Role:</strong> {item.role}
                    </p>
                    <p className="card-description">{item.description}</p>

                    <div className="participation-actions">
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => openPhotoGallery(item, 0)}
                      >
                        <Images size={14} /> Photos ({item.photos?.length || 0})
                      </button>

                      {item.certificateImage && (
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() =>
                            openPhotoGallery(item, item.photos ? item.photos.length : 0)
                          }
                        >
                          <FileCheck2 size={14} /> Certificate
                        </button>
                      )}

                      {item.externalLink && (
                        <a
                          href={item.externalLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost btn-sm"
                        >
                          <ExternalLink size={14} /> Link
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
