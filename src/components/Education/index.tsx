export const Education = () => {
  return (
    <section
      id="education"
      className="flex flex-col items-center gap-8 text-center px-16"
    >
      <div className="flex flex-col gap-4">
        <h2 className="text-[42px] text-secondary leading-16 font-bold">
          Ensino
        </h2>
        <p className="text-2xl">
          A Escola Maternal Raio de Luz oferece ensino de qualidade desde o
          Berçário até a Educação Infantil I. Conheça mais sobre cada etapa.
        </p>
      </div>
      <div className="flex flex-row gap-8">
        <Card name="Berçário" />
        <Card name="Maternal" />
        <Card name="Jardim I e II" />
        <Card name="Ensino Fundamental I" />
      </div>
    </section>
  );
};

const Card = ({ name }: { name: string }) => {
  return (
    <div className="relative w-[265px] h-[350px] p-6 rounded-3xl flex flex-col items-start justify-end gap-2">
      <div className="flex flex-row items-center min-h-12">
        <p className="font-bold text-2xl text-contrast text-start leading-none">
          {name}
        </p>
      </div>

      <div className="w-[68px] h-1 bg-hero-btn rounded-[20px]" />
      <div className="absolute inset-0 -z-10 bg-[url(/assets/school.jpg)] bg-cover bg-center brightness-70 rounded-3xl"></div>
    </div>
  );
};
