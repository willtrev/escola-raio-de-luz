"use client";

import Image from "next/image";
import { useRef } from "react";
import { useDraggable } from "react-use-draggable-scroll";

export const Family = () => {
  const ref = useRef<HTMLDivElement>(
    null
  ) as React.MutableRefObject<HTMLInputElement>;
  const { events } = useDraggable(ref);

  return (
    <section
      id="instagram"
      className="flex flex-col items-center gap-8 text-center p-16"
    >
      <h2 className="text-[42px] font-bold text-secondary leading-16">
        Familiares que já conhecem a nossa escola
      </h2>
      <div className="flex flex-col gap-16 items-center">
        <div
          {...events}
          ref={ref} // add reference and events to the wrapping div
          className="flex overflow-x-auto gap-8 max-w-[calc(100vw-128px)] scrollbar-hide"
        >
          <Post />
          <Post />
          <Post />
          <Post />
          <Post />
          <Post />
          <Post />
        </div>
      </div>
    </section>
  );
};

const Post = () => {
  return (
    <div className="select-none max-w-[466px] min-w-[466px] p-6 rounded-3xl flex flex-col items-start justify-end gap-2 bg-surface text-start">
      <div className="flex flex-row gap-3 items-center">
        <Image
          className="rounded-full"
          src="/assets/avatar.png"
          alt="avatar"
          width={64}
          height={64}
        />
        <div className="flex flex-col w-fit">
          <h3 className="text-2xl font-bold">Amélia Duarte</h3>
          <span className="text-footer">Mãe</span>
        </div>
      </div>
      <p className="text-xl text-[#1B281B]">
        Foi um ano de muita evolução, conquistas pessoais e superação. Ela faz
        questão de nos demonstrar estas ações e fica muito orgulhosa de
        conseguir com autonomia. 
      </p>
    </div>
  );
};
