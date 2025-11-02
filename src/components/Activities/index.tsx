import { EnglishIcon } from "@/icons/EnglishIcon";
import { SwimmingIcon } from "@/icons/SwimmingIcon";
import { JSX } from "react";

export const Activities = () => {
  return (
    <section
      id="activities"
      className="px-16 flex flex-col gap-16 text-center items-center p-16"
    >
      <div className="flex flex-col gap-4">
        <h2 className="text-[42px] text-secondary leading-16 font-bold">
          Atividades Extracurriculares
        </h2>
        <p className="text-2xl">
          Oferecemos diversas atividades extracurriculares que estimulam o
          desenvolvimento integral das crianças, valorizando seus talentos e
          incentivando a descoberta de novas habilidades.
        </p>
      </div>
      <div className="grid grid-cols-4 gap-6 w-fit">
        <ActivityItem name="Inglês" bg="#FF686B" icon={<EnglishIcon />} />
        <ActivityItem name="Natação" bg="#BDE0FE" icon={<SwimmingIcon />} />
        <ActivityItem name="Ballet" bg="#FF99C8" icon={<SwimmingIcon />} />
        <ActivityItem name="Karatê" bg="#A2D2FF" icon={<SwimmingIcon />} />
      </div>
    </section>
  );
};

interface ActivityItemProps {
  name: string;
  bg: string;
  icon: JSX.Element;
}

const ActivityItem = ({ name, bg, icon }: ActivityItemProps) => {
  return (
    <div className="flex flex-col gap-4 items-center w-[262px]">
      <div
        className={`w-[183px] h-[183px] rounded-full flex items-center justify-center`}
        style={{ backgroundColor: bg }}
      >
        {icon}
      </div>
      <div className="h-[68px]">
        <p className="text-[32px]">{name}</p>
      </div>
    </div>
  );
};
