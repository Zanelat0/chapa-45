import { CalendarDays } from 'lucide-react';
import type { PromocaoCardProps } from '../../interfaces/PromocaoProps';
import { formatarMoeda } from '../../utils/formatters';
import './PromocaoCard.css';

const formatarPercentual = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });

export function PromocaoCard({ promocao, onAproveitar }: PromocaoCardProps) {
  const destaque = promocao.percentualDesconto >= 20;
  const validade = promocao.validade.split('-').reverse().join('/');
  return (
    <article className="promo-card">
      <div className="promo-img-wrapper">
        <img src={promocao.imagem} alt={promocao.nome} loading="lazy" width="600" height="360" />
        <span className={'promo-desconto' + (destaque ? ' promo-desconto-destaque' : '')}>
          {formatarPercentual.format(promocao.percentualDesconto)}% de desconto
        </span>
      </div>
      <div className="promo-content">
        <span className="promo-category">{promocao.categoria}</span>
        <h3>{promocao.nome}</h3>
        <p className="promo-description">{promocao.descricao}</p>
        <div className="promo-prices">
          <s><span className="promo-sr">Preço original </span>{formatarMoeda(promocao.precoOriginal)}</s>
          <strong><span className="promo-sr">Preço promocional </span>{formatarMoeda(promocao.precoPromocional)}</strong>
        </div>
        <p className="promo-validity"><CalendarDays size={15} aria-hidden="true" /> Válido até <time dateTime={promocao.validade}>{validade}</time></p>
        <button type="button" className="promo-btn-aproveitar" onClick={() => onAproveitar(promocao)}>Aproveitar promoção</button>
      </div>
    </article>
  );
}
