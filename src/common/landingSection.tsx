import MediaIcons from "../components/Landing/midiaIcons";


export default function Landing() {
  return (
    <div className="flex relative flex-col items-center justify-center w-full h-[90vh] bg-primary">
      <div className="flex flex-col items-start gap-4 px-7 lg:px-0 tw-full">
        <p className="text-base text-secondary_text font-bold font-Iceland">Olá, eu sou</p>
        <h1 className="lg:text-8xl text-4xl font-extrabold text-primary_text -mt-4">
          Jonatas Gollmann
        </h1>
        <div>
          <h2 className="font-Iceland text-xl lg:text-3xl font-bold text-secondary_text border-t-2 border-t-primary_text w-fit">Desenvolvedor web</h2>
          <p className="lg:text-xl text-secondary_text">
            Especializado em criar experiências digitais modernas e acessíveis.
          </p>
        </div>
      </div>
      <MediaIcons />
    </div>
  );
}
