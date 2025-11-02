import { LocationIcon } from "@/icons/location";
import { PhoneIcon } from "@/icons/socialMedia/phone";
import { WhatsappIcon } from "@/icons/socialMedia/whatsapp";
import Image from "next/image";

export const Footer = () => {
  return (
    <footer className="bg-surface p-16">
      <div className="w-full h-full flex flex-row items-start justify-evenly">
        <Image
          src="/assets/logo.png"
          width={256}
          height={0}
          alt="Logo"
          style={{ width: "auto", height: "auto" }}
        />

        <Menu title="Links">
          <p>Início</p>
          <p>Contato</p>
        </Menu>
        <Menu title="Entre em contato">
          <div className="flex flex-row gap-1">
            <PhoneIcon />
            <p>(65) 3364-1346</p>
          </div>

          <div className="flex flex-row gap-1">
            <WhatsappIcon />
            <p>(65) 3364-1346</p>
          </div>
        </Menu>
        <Menu title="Endereço">
          <div className="flex flex-row gap-1">
            <LocationIcon />
            <p>
              R. Clóvis Huguenei, 225 - Centro <br /> Norte Várzea Grande - MT
            </p>
          </div>
        </Menu>
      </div>
    </footer>
  );
};

const Menu = ({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) => {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-bold">{title}</p>
      {children}
    </div>
  );
};
