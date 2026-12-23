import { useEffect } from 'react';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';
import { buildAffiliateUrl } from '../data/affiliates';
import { formatBRL, type Perfume } from '../data/types';

interface PerfumeModalProps {
  perfume: Perfume | null;
  onClose: () => void;
}

export function PerfumeModal({ perfume, onClose }: PerfumeModalProps) {
  useEffect(() => {
    if (!perfume) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [perfume, onClose]);

  if (!perfume) return null;

  const sortedOffers = [...perfume.offers].sort((a, b) => a.price - b.price);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="perfumeModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-head">
          <span className="modal-brand">
            {perfume.brand} · {perfume.concentration} · {perfume.volume}
          </span>
          <button
            type="button"
            className="modal-close"
            aria-label="Fechar comparador"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-grid">
          <div className="modal-stage">
            <img
              src={perfume.image}
              alt={`${perfume.brand} ${perfume.name} frasco original`}
            />
            <div className="modal-metrics">
              <div className="metric-box">
                <span className="metric-label">Fixação média</span>
                <span className="metric-val">{perfume.longevityHours}h+</span>
              </div>
              <div className="metric-box">
                <span className="metric-label">Projeção</span>
                <span className="metric-val">{perfume.projection}</span>
              </div>
            </div>
          </div>

          <div className="modal-content">
            <h3 id="perfumeModalTitle" className="modal-title">
              {perfume.name}
            </h3>
            <p className="modal-desc">{perfume.description}</p>

            <div className="offers-list">
              {sortedOffers.map((offer, idx) => (
                <div className={`offer-row${idx === 0 ? ' is-best' : ''}`} key={offer.store}>
                  <div>
                    <div className="offer-store-name">
                      {offer.store} {idx === 0 ? '· Melhor preço' : ''}
                    </div>
                    <div className="offer-badge">
                      <ShieldCheck size={14} />
                      <span>
                        {offer.sellerBadge}
                        {offer.freeShipping ? ' · Frete grátis' : ''}
                      </span>
                    </div>
                  </div>
                  <div className="offer-right">
                    <span className="offer-price">{formatBRL(offer.price)}</span>
                    <a
                      href={buildAffiliateUrl(offer)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn btn--sm ${idx === 0 ? 'btn--gold' : 'btn--dark'}`}
                    >
                      Abrir
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="notes-block">
              <div>
                <strong>Inspiração olfativa:</strong> {perfume.inspiredBy}
              </div>
              <div>
                <strong>Notas de topo:</strong> {perfume.notes.top.join(', ')}
              </div>
              <div>
                <strong>Notas de coração:</strong> {perfume.notes.heart.join(', ')}
              </div>
              <div>
                <strong>Notas de fundo:</strong> {perfume.notes.base.join(', ')}
              </div>
              <div>
                <strong>Ocasiões:</strong> {perfume.occasions.join(', ')} ({perfume.seasons.join(', ')})
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
