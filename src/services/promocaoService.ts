import { lanches } from '../data/lanches';
import { bebidas } from '../data/bebidasData';
import type { PromocaoRegistro, PromocaoCompleta } from '../interfaces/PromocaoProps';

interface PromocaoEstendida extends PromocaoRegistro {
  categoria: string;
  bebidaId?: number;
}

const promocoesCadastradas: PromocaoEstendida[] = [
  { id: 1, lancheId: 1, precoPromocional: 14.9, categoria: 'Hambúrgueres', inicio: '2026-12-01', validade: '2027-03-31' },
  { id: 2, lancheId: 2, precoPromocional: 18.9, categoria: 'Hambúrgueres', inicio: '2026-12-01', validade: '2027-03-31' },
  { id: 3, lancheId: 3, precoPromocional: 11.9, categoria: 'Sanduíches', inicio: '2026-12-01', validade: '2027-03-31' },
  { id: 4, lancheId: 4, precoPromocional: 13.99, categoria: 'Sanduíches', inicio: '2026-12-01', validade: '2027-03-31' },
  { id: 5, lancheId: 5, precoPromocional: 7.9, categoria: 'Acompanhamentos', inicio: '2026-12-01', validade: '2027-03-31' },
  { id: 6, lancheId: 6, precoPromocional: 8.9, categoria: 'Acompanhamentos', inicio: '2026-12-01', validade: '2027-03-31' },
  { id: 7, lancheId: 1, bebidaId: 101, precoPromocional: 19.9, categoria: 'Combos', inicio: '2026-12-01', validade: '2027-03-31' },
  { id: 8, lancheId: 2, bebidaId: 102, precoPromocional: 23.9, categoria: 'Combos', inicio: '2026-12-01', validade: '2027-03-31' },
  { id: 9, lancheId: 5, bebidaId: 103, precoPromocional: 12.9, categoria: 'Combos', inicio: '2026-12-01', validade: '2027-03-31' },
];

export function buscarPromocoesAtivas(agora = new Date()): PromocaoCompleta[] {
  const hoje = [
    agora.getFullYear(),
    String(agora.getMonth() + 1).padStart(2, '0'),
    String(agora.getDate()).padStart(2, '0'),
  ].join('-');

  return promocoesCadastradas.flatMap(promo => {
    if (hoje < promo.inicio || hoje > promo.validade) return [];
    const lanche = lanches.find(item => item.id === promo.lancheId);
    if (!lanche) return [];
    const bebida = bebidas.find(item => item.id === promo.bebidaId);
    if (promo.bebidaId && !bebida) return [];

    const precoOriginal = lanche.valor + (bebida ? Number(bebida.valor) : 0);
    const originalCentavos = Math.round(precoOriginal * 100);
    const desconto = originalCentavos - Math.round(promo.precoPromocional * 100);
    if (desconto <= 0) return [];

    return [{
      id: promo.id,
      lancheId: lanche.id,
      nome: bebida ? `Combo ${lanche.nome} + ${bebida.nome}` : lanche.nome,
      descricao: bebida ? `${lanche.descricao} Acompanha ${bebida.nome} (${bebida.volume}).` : lanche.descricao,
      categoria: promo.categoria,
      imagem: lanche.imagem,
      precoOriginal,
      precoPromocional: promo.precoPromocional,
      percentualDesconto: Math.floor(desconto * 10_000 / originalCentavos) / 100,
      validade: promo.validade,
    }];
  });
}
