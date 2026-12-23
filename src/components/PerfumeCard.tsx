import { ExternalLink, ShieldCheck, Star } from 'lucide-react';
import { buildAffiliateUrl } from '../data/affiliates';
import { formatBRL, getBestOffer, getSavingsPercent, type Perfume } from '../data/types';

interface PerfumeCardProps {
  perfume: Perfume;
  onCompare: (perfume: Perfume) => void;
}

export function PerfumeCard({ perfume, onCompare }: PerfumeCardProps) {
  const best = getBestOffer(perfume);
  const savings = getSavingsPercent(perfume);

  return (
    <article className="perfume-card">
      <div className="perfume-stage">
        {savings > 0 && <span className="savings-flag">-{savings}% vs. média</span>}
        <span className="perfume-rating" title="Avaliação média verificada">
          <Star size={13} />
          {perfume.rating.toFixed(1)}
        </span>
        <img
          src={perfume.image}
          alt={`${perfume.brand} ${perfume.name} ${perfume.volume} frasco original`}
          loading="lazy"
        />
      </div>

      <div className="perfume-body">
        <div className="perfume-brand-row">
          <span>{perfume.brand}</span>
          <span className="perfume-gender">
            {perfume.gender} · {perfume.volume}
          </span>
        </div>

        <h3 className="perfume-name">{perfume.name}</h3>
        <p className="perfume-inspired">Inspiração: {perfume.inspiredBy}</p>

        <div className="perfume-price-box">
          <div className="price-top-line">
            <span className="best-price">{formatBRL(best.price)}</span>
            {perfume.averageMarketPrice > best.price && (
              <span className="old-price">{formatBRL(perfume.averageMarketPrice)}</span>
            )}
          </div>
          <div className="best-store-line">
            <ShieldCheck size={15} />
            <span>
              Menor preço na {best.store} ({perfume.offers.length} lojas)
            </span>
          </div>
        </div>

        <div className="perfume-actions">
          <button
            type="button"
            className="btn btn--dark btn--sm"
            onClick={() => onCompare(perfume)}
          >
            Comparar lojas
          </button>
          <a
            href={buildAffiliateUrl(best)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--gold btn--sm"
            aria-label={`Ir para a melhor oferta de ${perfume.name} na ${best.store}`}
          >
            Ir à loja
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}
