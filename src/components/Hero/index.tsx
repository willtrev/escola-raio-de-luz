export const Hero = () => {
  return (
    <div
      className="h-[720px] px-16 flex items-center justify-start w-full 
      bg-cover bg-center bg-[url(/assets/hero.jpg)]"
    >
      <div className="relative top-[34px] text-contrast leading-none flex flex-col gap-6">
        <h1 className="text-[64px] font-bold">Matrícula 2026</h1>
        <p className="text-xl font-bold">
          Desenvolvimento <br /> em um ambiente acolhedor
        </p>
        <button className="text-2xl font-bold bg-hero-btn p-2.5 rounded-2xl w-fit cursor-pointer">
          Quero agendar uma visita
        </button>
      </div>
    </div>
  );
};
