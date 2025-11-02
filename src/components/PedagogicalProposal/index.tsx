export const PedagogicalProposal = () => {
  return (
    <section
      id="proposal"
      className="flex flex-col items-center gap-9 text-center px-16"
    >
      <div className="flex flex-col gap-4">
        <h2 className="text-[42px] text-secondary leading-16 font-bold">
          Proposta Pedagógica
        </h2>
        <p className="text-2xl">
          Texto explicativo sobre a proposta pedagógica.
        </p>
      </div>
      <button className="w-fit rounded-4xl text-2xl cursor-pointer bg-btn py-6 px-16">
        Saiba mais
      </button>
    </section>
  );
};
