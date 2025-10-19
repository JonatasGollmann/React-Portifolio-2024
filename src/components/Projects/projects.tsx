import MainTittle from "../Titles/MainTittle";
import BlokotoBG from '/src/assets/background_Blokoto.png'
import BlokotoLogo from '/src/assets/blokoto_logo.svg'

export default function Projects() {
  return (
    <div className="flex flex-col container justify-center gap-4 px-8 lg:px-32" id="projects">
      <MainTittle text="Projetos" number="05." />
      <div className="">
        <div className="relative h-[400px] group ">
          <div className="size-full absolute bg-gradient-to-bl to-primary_text from-secondary_text rounded-2xl mix-blend-color opacity-50 shadow-md"></div>
          <img
            src={BlokotoLogo}
            className="absolute min-w-[220px] w-1/4 left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2"
            alt=""
          />
          <p className="text-white absolute left-1/2 top-1/2 text-xs lg:text-sm text-justify -translate-x-1/2 -translate-y-1/2">Crie, explore e compartilhe suas proprias ideias e experiências. Blokoto é um jogo de construção de mundos onde você pode expressar sua criatividade e compartilhar suas criações com outros jogadores.</p>
          <a
            href="https://blokoto.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-[220px] absolute left-1/2 bottom-2 bg-orange-600 p-2 rounded-xl -translate-x-1/2 -translate-y-1/2 text-sm text-center font-bold text-white hover:scale-105 transition-all shadow-xl hover:bg-orange-700"
          >
            Conheça mais sobre o Blokoto
          </a>
          <img
            src={BlokotoBG}
            alt=""
            className="w-full h-full object-cover rounded-2xl border border-primary_text/30 group-hover:border-primary_text transition-all shadow-md"
          />
        </div>
        
      </div>
    </div>
  );
}
