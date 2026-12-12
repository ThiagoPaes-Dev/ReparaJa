import { useState } from "react";
import { Button } from "../../components/ui/Button";
import logo from "../../assets/logo-reparaja.png";
import fundo from "../../assets/fundo-Home.png";

interface ItemMenu {
  id: number;
  nome: string;
  destino: string;
}

type MenuAberto = "servicos" | "profissionais" | null;

export function Home() {
  const itensServico: ItemMenu[] = [
    { id: 1, nome: "Elétrica Residencial e Comercial", destino: "#eletrica" },
    { id: 2, nome: "Hidráulica e Encanamento", destino: "#hidraulica" },
    { id: 3, nome: "Montagem e Desmontagem de Móveis", destino: "#montagem" },
    { id: 4, nome: "Climatização e Ar-Condicionado", destino: "#climatizacao" },
    { id: 5, nome: "Pintura e Pequenos Acabamentos", destino: "#pintura" },
    { id: 6, nome: "Serralheria e Vidraçaria", destino: "#serralheria" },
    {
      id: 7,
      nome: "Manutenção de Eletrodomésticos",
      destino: "#eletrodomesticos",
    },
  ];

  const itensProfissionais: ItemMenu[] = [
    { id: 1, nome: "Como funciona", destino: "#como-funciona-profissional" },
    {
      id: 2,
      nome: "Oferecer meus serviços",
      destino: "#cadastro-profissional",
    },
    { id: 3, nome: "Acesso profissional", destino: "#acesso-profissional" },
  ];

  const blocosCategorias = [
    { id: 1, nome: "Hidráulica" },
    { id: 2, nome: "Elétrica" },
    { id: 3, nome: "Montagem de Móveis" },
  ];

  const beneficios = [
    {
      id: 1,
      icone: "✓",
      titulo: "Profissionais",
      descricao: "Verificados",
      cor: "bg-blue-700",
    },
    {
      id: 2,
      icone: "★",
      titulo: "Avaliações Reais",
      descricao: "de Clientes",
      cor: "text-orange-500",
    },
    {
      id: 3,
      icone: "ϟ",
      titulo: "Atendimento",
      descricao: "Rápido",
      cor: "text-blue-700",
    },
    {
      id: 4,
      icone: "♙",
      titulo: "Pagamento Seguro",
      descricao: "",
      cor: "bg-blue-700",
    },
  ];

  const [menuAberto, setMenuAberto] = useState<MenuAberto>(null);
  const [menuMobileAberto, setMenuMobileAberto] = useState(false);

  const alternarMenu = (menu: Exclude<MenuAberto, null>) => {
    setMenuAberto((menuAtual) => (menuAtual === menu ? null : menu));
  };

  const fecharMenus = () => {
    setMenuAberto(null);
    setMenuMobileAberto(false);
  };

  return (
    
    <div className="min-h-screen w-full bg-white flex flex-col">

      {/* Cabeçalho da página */}
      <header className="relative z-20 h-20 bg-white border-b border-gray-200">
        <nav
          aria-label="Navegação principal"
          className="max-w-350 mx-auto h-full px-4 md:px-6 lg:px-12 flex items-center justify-between md:justify-center gap-3 md:gap-8 lg:gap-12"
        >
          <img
            className="w-32 sm:w-44 lg:w-48 h-auto object-contain shrink-0"
            src={logo}
            alt="Logo ReparaJá"
          />

          <div className="hidden md:flex items-center gap-5 lg:gap-8">
            <div className="relative">
              <button
                type="button"
                onClick={() => alternarMenu("servicos")}
                aria-expanded={menuAberto === "servicos"}
                aria-controls="menu-servicos"
                className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-orange-500 transition cursor-pointer"
              >
                Serviços
                <span className="text-[10px]">
                  {menuAberto === "servicos" ? "▲" : "▼"}
                </span>
              </button>

              {menuAberto === "servicos" && (
                <ul
                  id="menu-servicos"
                  className="absolute top-full left-0 mt-4 w-72 bg-white border border-gray-200 rounded-xl shadow-xl py-2 z-50"
                >
                  {itensServico.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.destino}
                        onClick={fecharMenus}
                        className="block px-4 py-3 text-sm text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition"
                      >
                        {item.nome}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => alternarMenu("profissionais")}
                aria-expanded={menuAberto === "profissionais"}
                aria-controls="menu-profissionais"
                className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-orange-500 transition cursor-pointer"
              >
                Para Profissionais
                <span className="text-[10px]">
                  {menuAberto === "profissionais" ? "▲" : "▼"}
                </span>
              </button>

              {menuAberto === "profissionais" && (
                <ul
                  id="menu-profissionais"
                  className="absolute top-full left-0 mt-4 w-64 bg-white border border-gray-200 rounded-xl shadow-xl py-2 z-50"
                >
                  {itensProfissionais.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.destino}
                        onClick={fecharMenus}
                        className="block px-4 py-3 text-sm text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition"
                      >
                        {item.nome}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <a
              href="#sobre"
              className="text-sm font-semibold text-slate-700 hover:text-orange-500 transition"
            >
              Sobre
            </a>

            <a
              href="#ajuda"
              className="text-sm font-semibold text-slate-700 hover:text-orange-500 transition"
            >
              Ajuda
            </a>
          </div>

          <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
            <Button className="h-10 w-25 border px-3 lg:px-5 py-2 text-sm font-semibold text-slate-700 hover:text-orange-500 transition rounded-full cursor-pointer">
              Entrar
            </Button>

            <Button className="h-10 w-25 px-4 lg:px-6 py-2.5 text-sm font-semibold text-white bg-orange-500 rounded-full hover:bg-orange-600 transition cursor-pointer">
              Cadastrar
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMenuMobileAberto((aberto) => !aberto)}
            aria-label={menuMobileAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuMobileAberto}
            aria-controls="menu-mobile"
            className="md:hidden text-2xl text-slate-700 hover:text-orange-500 cursor-pointer"
          >
            {menuMobileAberto ? "✕" : "☰"}
          </button>
        </nav>

        {menuMobileAberto && (
          <div
            id="menu-mobile"
            className="absolute top-full left-0 w-full md:hidden bg-white border-b border-gray-200 shadow-xl"
          >
            <div className="flex flex-col px-5 py-4 gap-3">
              <div>
                <button
                  type="button"
                  onClick={() => alternarMenu("servicos")}
                  aria-expanded={menuAberto === "servicos"}
                  className="w-full flex items-center justify-between py-2 text-sm font-semibold text-slate-700"
                >
                  Serviços
                  <span>{menuAberto === "servicos" ? "▲" : "▼"}</span>
                </button>

                {menuAberto === "servicos" && (
                  <ul className="pl-3 border-l-2 border-orange-400">
                    {itensServico.map((item) => (
                      <li key={item.id}>
                        <a
                          href={item.destino}
                          onClick={fecharMenus}
                          className="block py-2 text-sm text-slate-700 hover:text-orange-500"
                        >
                          {item.nome}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => alternarMenu("profissionais")}
                  aria-expanded={menuAberto === "profissionais"}
                  className="w-full flex items-center justify-between py-2 text-sm font-semibold text-slate-700"
                >
                  Para Profissionais
                  <span>{menuAberto === "profissionais" ? "▲" : "▼"}</span>
                </button>

                {menuAberto === "profissionais" && (
                  <ul className="pl-3 border-l-2 border-orange-400">
                    {itensProfissionais.map((item) => (
                      <li key={item.id}>
                        <a
                          href={item.destino}
                          onClick={fecharMenus}
                          className="block py-2 text-sm text-slate-700 hover:text-orange-500"
                        >
                          {item.nome}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <a
                href="#sobre"
                onClick={fecharMenus}
                className="py-2 text-sm font-semibold text-slate-700 hover:text-orange-500"
              >
                Sobre
              </a>

              <a
                href="#ajuda"
                onClick={fecharMenus}
                className="py-2 text-sm font-semibold text-slate-700 hover:text-orange-500"
              >
                Ajuda
              </a>

              <div className="flex gap-3 pt-2">
                <Button className="flex-1 h-10 border px-3 py-2 text-sm font-semibold text-slate-700 rounded-full">
                  Entrar
                </Button>

                <Button className="flex-1 h-10 px-3 py-2 text-sm font-semibold text-white bg-orange-500 rounded-full hover:bg-orange-600 transition">
                  Cadastrar
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>
      
      {/* Conteúdo principal da página */}

      <main className="flex-1 flex flex-col">
        <section className="relative flex-1 min-h-125 overflow-hidden">
          <img
            src={fundo}
            alt="Profissional de manutenção do ReparaJá"
            className="absolute inset-0 w-full h-full object-cover object-[65%_center] sm:object-center"
          />

          <div className="relative w-[90%] md:size-[80%] h-full top-10 z-10 max-w-350 mx-auto min-h-125 px-4 sm:px-8 md:px-16 flex items-center">
            <div className="w-full md:w-[55%] max-w-155">
              <h1 className="text-3xl sm:text-4xl md:text-[56px] font-bold leading-[1.08] tracking-tight text-white">
                Encontre. Compare.
                <span className="block text-orange-500">Resolva.</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base md:text-xl leading-relaxed text-white max-w-137.5">
                Conecte-se com profissionais de confiança para qualquer serviço
                de manutenção.
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-6">
                {blocosCategorias.map((categoria) => (
                  <span
                    key={categoria.id}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-900/50 hover:bg-orange-500/60 rounded-full text-white text-sm font-medium transition"
                  >
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-orange-500 text-white text-xs">
                      ✓
                    </span>

                    {categoria.nome}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé da página */}
      <footer className="w-full bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-350 mx-auto px-4 sm:px-8 md:px-16 min-h-25 grid grid-cols-2 md:grid-cols-4 items-center gap-3 sm:gap-6 py-5">
          {beneficios.map((beneficio) => (
            <div
              key={beneficio.id}
              className="flex items-center justify-center gap-2 sm:gap-4"
            >
              <span
                className={`flex items-center justify-center text-xl sm:text-2xl font-bold ${
                  beneficio.cor
                } ${
                  beneficio.id === 1 || beneficio.id === 4
                    ? "w-9 h-9 rounded-md text-white"
                    : "w-9 h-9"
                }`}
              >
                {beneficio.icone}
              </span>

              <div className="text-xs sm:text-sm font-semibold leading-tight text-slate-700">
                <p>{beneficio.titulo}</p>
                {beneficio.descricao && <p>{beneficio.descricao}</p>}
              </div>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
