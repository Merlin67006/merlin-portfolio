import { Award, Calendar, ExternalLink, Maximize2, Trophy } from 'lucide-react';
import { achievementsList } from '../data/achievements';
import SectionTitle from './SectionTitle';
import SmartImage from './SmartImage';

export default function Achievements({ onOpenModal }) {
  const openAchievementModal = (item) => {
    onOpenModal({
      badge: item.award,
      title: item.title,
      subtitle: `${item.institution} · ${item.date}`,
      image: item.image,
      description: item.description,
      externalLink: item.proofLink,
      meta: [
        { label: 'Award / Position', value: item.award },
        ...(item.prize ? [{ label: 'Prize', value: item.prize }] : []),
        { label: 'Institution', value: item.institution },
        { label: 'Date', value: item.date },
      ],
    });
  };

  return (
    <section id="achievements" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="07 / Honours & Prizes"
          title="Achievements"
          subtitle="Competitions, awards, and formal recognitions earned across technical arenas."
        />

        <div className="achievements-grid">
          {achievementsList.map((item) => (
            <article key={item.id} className="surface-card achievement-card reveal">
              <div className="achievement-media">
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  placeholderTitle="Award / Certificate Photo"
                  placeholderHint={`Upload image at public${item.image}`}
                  icon={Trophy}
                  aspectRatio="16 / 10"
                  onClick={() => openAchievementModal(item)}
                />
                <button
                  type="button"
                  className="media-zoom-pill"
                  onClick={() => openAchievementModal(item)}
                  aria-label={`Preview ${item.title}`}
                >
                  <Maximize2 size={14} /> Full Preview
                </button>
              </div>

              <div className="achievement-body">
                <div className="card-top-meta">
                  <span className="tag-pill tag-pill--accent">
                    <Trophy size={13} /> {item.award}
                  </span>
                  {item.prize && <span className="tag-pill tag-pill--rose">{item.prize}</span>}
                </div>

                <h3 className="card-title">{item.title}</h3>
                <p className="achievement-inst">{item.institution}</p>
                <p className="card-description">{item.description}</p>

                <div className="achievement-footer">
                  <span className="meta-chip">
                    <Calendar size={14} /> {item.date}
                  </span>

                  <div className="achievement-actions">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => openAchievementModal(item)}
                    >
                      <Award size={14} /> View Gallery
                    </button>
                    {item.proofLink && (
                      <a
                        href={item.proofLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-sm"
                      >
                        <ExternalLink size={14} /> Proof
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
