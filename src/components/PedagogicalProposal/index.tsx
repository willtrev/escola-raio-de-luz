export const PedagogicalProposal = () => {
  return (
    <section
      id="proposal"
      className="flex flex-col items-center gap-4 text-center p-16"
    >
      <h2 className="text-[42px] text-secondary leading-16">
        Proposta Pedagógica
      </h2>
      <p className="text-2xl">Texto explicativo sobre a proposta pedagógica.</p>
      <button className="w-fit rounded-4xl text-2xl cursor-pointer bg-btn py-6 px-16">
        Saiba mais
      </button>
    </section>
  );
};
