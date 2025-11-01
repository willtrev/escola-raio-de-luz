import Image from "next/image";

export const Header = () => {
  return (
    <header className="bg-surface px-16 h-20">
      <div className="w-full h-full flex flex-row items-center justify-between">
        <Image
          src="/assets/logo.png"
          width={125}
          height={0}
          alt="Logo"
          style={{ width: "auto", height: "auto" }}
        />

        <div className="flex flex-row gap-[50px] text-primary">
          <a className="cursor-pointer">Home</a>
          <a href="#school" className="cursor-pointer">
            A Escola
          </a>
          <a href="#proposal" className="cursor-pointer">
            Proposta Pedagógica
          </a>
          <a href="structure" className="cursor-pointer">
            Estrutura
          </a>
        </div>
      </div>
    </header>
  );
};
