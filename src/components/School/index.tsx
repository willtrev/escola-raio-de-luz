import Image from "next/image";

export const School = () => {
  return (
    <section id="school" className="p-16">
      <div className="flex flex-row items-center justify-center gap-[62px]">
        <div className="flex flex-col gap-6">
          <div className="w-[94px] h-1 bg-hero-btn rounded-[20px]" />
          <h2 className="text-5xl text-primary">
            <strong>Escola Maternal Raio de Luz</strong> seu futuro começa aqui!
          </h2>
          <p className="text-xl">
            Com objetivo de ensino nos anos Iniciais é oferecer vivências que
            despertem a curiosidade das crianças por novos saberes. Por meio de
            atividades interdisciplinares, as aulas incentivam a postura
            investigativa para que, com as próprias mãos e ideias, os alunos
            sejam capazes de pensar e solucionar problemas.
          </p>
          <p className="text-xl">
            O brincar, tão importante para esta faixa etária, acontece em
            diferentes momentos e de formas que valorizam o aprendizado: é o
            aprender brincando aliado ao ser feliz na escola. Em paralelo, nos
            dois primeiros anos do Ensino Fundamental, a escola trabalha na
            consolidação da alfabetização.
          </p>
        </div>

        <div
          className="min-w-[520px] min-h-[464px] h-[464px] bg-amber-300 overflow-hidden"
          style={{
            WebkitClipPath:
              "path('M274.158 6.51392C344.574 -2.25377 424.431 -10.4266 473.576 40.7597C526.202 95.572 527.337 179.65 511.806 254.032C495.842 330.489 459.481 404.677 390.102 440.551C318.584 477.53 233.766 469.191 160.578 435.641C85.4169 401.187 8.41571 344.495 0.933437 262.152C-6.02973 185.522 72.4121 136.282 128.6 83.7113C170.793 44.2343 216.819 13.6524 274.158 6.51392Z')",
            clipPath:
              "path('M274.158 6.51392C344.574 -2.25377 424.431 -10.4266 473.576 40.7597C526.202 95.572 527.337 179.65 511.806 254.032C495.842 330.489 459.481 404.677 390.102 440.551C318.584 477.53 233.766 469.191 160.578 435.641C85.4169 401.187 8.41571 344.495 0.933437 262.152C-6.02973 185.522 72.4121 136.282 128.6 83.7113C170.793 44.2343 216.819 13.6524 274.158 6.51392Z')",
          }}
        >
          <Image
            src="/assets/school.jpg"
            width={592}
            height={464}
            alt=""
            objectFit="cover"
            className="min-h-[464px] h-[464px]"
          />
        </div>
      </div>
    </section>
  );
};
