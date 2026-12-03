import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, Search, ShoppingBag, X } from 'lucide-react';
import type { PromocaoCompleta } from '../../interfaces/PromocaoProps';
import { buscarPromocoesAtivas } from '../../services/promocaoService';
import { adicionarAoCarrinho } from '../../services/carrinhoService';
import { obterUsuarioLogado } from '../../services/loginService';
import { PromocaoCard } from '../../components/PromocaoCard/PromocaoCard';
import './Promocoes.css';

const categorias = ['Todas', 'Hambúrgueres', 'Sanduíches', 'Combos', 'Acompanhamentos'];

function normalizar(texto: string) {
  return texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').trim().toLocaleLowerCase('pt-BR');
}

export default function Promocoes() {
  const [promocoes, setPromocoes] = useState<PromocaoCompleta[] | null>(null);
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('Todas');
  const [feedback, setFeedback] = useState<{ mensagem: string; cadastrado: boolean } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    function atualizar() {
      setPromocoes(buscarPromocoesAtivas());
    }
    const inicial = window.setTimeout(atualizar, 0);
    const intervalo = window.setInterval(atualizar, 60_000);
    return () => {
      window.clearTimeout(inicial);
      window.clearInterval(intervalo);
    };
  }, []);

  const visiveis = promocoes?.filter(item =>
    (categoria === 'Todas' || item.categoria === categoria) &&
    normalizar(item.nome).includes(normalizar(busca)),
  );

  function aproveitar(promocao: PromocaoCompleta) {
    if (!buscarPromocoesAtivas().some(item => item.id === promocao.id)) {
      setPromocoes(buscarPromocoesAtivas());
      return;
    }

    const usuario = obterUsuarioLogado();
    if (usuario) {
      adicionarAoCarrinho({
        produtoId: promocao.lancheId,
        nome: promocao.nome,
        imagem: promocao.imagem,
        precoUnitario: promocao.precoPromocional,
      });
      setFeedback({ mensagem: `${usuario.nome}, adicionamos ${promocao.nome} à sua sacola com o preço promocional.`, cadastrado: true });
    } else {
      setFeedback({ mensagem: `Cadastre-se para aproveitar a promoção de ${promocao.nome}.`, cadastrado: false });
    }
    dialog.current?.showModal();
  }

  return (
    <div className="ofertas">
      <header className="ofertas-topo">
        <div className="ofertas-largura ofertas-barra">
          <Link className="ofertas-marca" to="/cardapio">Chapa <span>45</span></Link>
          <nav aria-label="Navegação principal">
            <NavLink to="/cardapio">Cardápio</NavLink>
            <NavLink to="/promocoes">Promoções</NavLink>
          </nav>
          <Link className="ofertas-sacola" to="/carrinho"><ShoppingBag size={18} aria-hidden="true" /> Sacola</Link>
        </div>
      </header>

      <main id="conteudo">
        <section className="ofertas-hero" aria-labelledby="titulo-ofertas">
          <div className="ofertas-largura ofertas-hero-miolo">
            <div className="ofertas-intro">
              <h1 id="titulo-ofertas">Promoções<br />da chapa</h1>
              <p>Hambúrgueres, sanduíches e combos com preço especial.</p>
              <a href="#lista-ofertas">Ver ofertas <ArrowRight size={19} aria-hidden="true" /></a>
            </div>
            <div className="ofertas-foto"><img src={import.meta.env.BASE_URL + 'fotos/lanche-1.jpg'} alt="" fetchPriority="high" /></div>
          </div>
        </section>

        <section id="lista-ofertas" className="ofertas-largura ofertas-lista" aria-labelledby="titulo-lista">
          <div className="ofertas-lista-topo">
            <h2 id="titulo-lista">Ofertas disponíveis</h2>
            <label className="ofertas-busca">
              <Search size={19} aria-hidden="true" />
              <input type="search" placeholder="Buscar pelo nome" aria-label="Buscar pelo nome do lanche" value={busca} onChange={event => setBusca(event.target.value)} />
            </label>
          </div>
          <div className="ofertas-controles">
            <div className="ofertas-filtros" role="group" aria-label="Categorias">
              {categorias.map(item => <button key={item} type="button" aria-pressed={categoria === item} onClick={() => setCategoria(item)}>{item}</button>)}
            </div>
            <span className="ofertas-contagem" role="status">{visiveis && `${visiveis.length} ${visiveis.length === 1 ? 'oferta' : 'ofertas'}`}</span>
          </div>

          {!visiveis ? <p role="status">Carregando promoções…</p> : visiveis.length ? (
            <div className="ofertas-grid">
              {visiveis.map(promocao => <PromocaoCard key={promocao.id} promocao={promocao} onAproveitar={aproveitar} />)}
            </div>
          ) : (
            <div className="ofertas-vazio">
              <p>{promocoes?.length ? 'Nenhuma promoção corresponde à busca ou à categoria.' : 'Nenhuma promoção está vigente no momento.'}</p>
              {!!promocoes?.length && <button type="button" onClick={() => { setBusca(''); setCategoria('Todas'); }}>Limpar filtros</button>}
            </div>
          )}
        </section>
      </main>

      <dialog className="ofertas-dialog" ref={dialog} aria-labelledby="ofertas-dialog-titulo" onClose={() => setFeedback(null)}>
        {feedback && <>
          <div className="ofertas-dialog-topo">
            <h2 id="ofertas-dialog-titulo">{feedback.cadastrado ? 'Adicionado à sacola' : 'Cadastro necessário'}</h2>
            <button type="button" aria-label="Fechar" onClick={() => dialog.current?.close()}><X size={22} /></button>
          </div>
          <p>{feedback.mensagem}</p>
          {feedback.cadastrado
            ? <Link className="ofertas-dialog-acao" to="/carrinho">Ver sacola</Link>
            : <Link className="ofertas-dialog-acao" to="/cadastro" state={{ voltarParaPromocoes: true }}>Ir para o cadastro</Link>}
        </>}
      </dialog>
    </div>
  );
}
