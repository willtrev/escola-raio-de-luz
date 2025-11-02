import { InstagramIcon } from "@/icons/socialMedia/instagram";

export const Instagram = () => {
  return (
    <section
      id="instagram"
      className="flex flex-col items-center gap-8 text-center p-16 font-bold"
    >
      <h2 className="text-[42px] text-secondary leading-16">Instagram</h2>
      <div className="flex flex-col gap-16 items-center">
        <div className="flex flex-row gap-8">
          <Post />
          <Post />
          <Post />
          <Post />
        </div>
        <button className="w-fit rounded-4xl text-2xl cursor-pointer bg-btn py-6 px-16">
          <div
            className="w-full flex flex-row items-center"
            style={{ gap: "10px" }}
          >
            <InstagramIcon />
            <p className="font-400">Acompanhe nossas novidades no Instagram</p>
          </div>
        </button>
      </div>
    </section>
  );
};

const Post = () => {
  return (
    <div className="relative w-[268px] h-[268px] p-6 rounded-3xl flex flex-col items-start justify-end gap-2">
      <div className="absolute inset-0 -z-10 bg-[url(/assets/school.jpg)] bg-cover bg-center rounded-3xl"></div>
    </div>
  );
};
