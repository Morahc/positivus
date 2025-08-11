import { motion } from "motion/react";

type TeamCardProps = {
  name: string;
  title: string;
  image: string;
  bio: string;
};

export default function TeamCard({ name, title, image, bio }: TeamCardProps) {
  return (
    <motion.div
      whileHover={{
        y: -5,
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 6px 0px 0 rgba(0, 0, 0)",
        scale: 1.01,
        transition: { type: "spring", stiffness: 400, damping: 20 },
      }}
      whileTap={{ scale: 0.98 }}
      className="p-4 lg:p-8 flex flex-col gap-3 lg:gap-5 border border-black rounded-4xl shadow-"
    >
      <div className="flex gap-6 items-end">
        <img src={image} alt={title} className="size-15 lg:size-[100px]" />
        <div>
          <h4 className="font-semibold">{name}</h4>
          <p>{title}</p>
        </div>
      </div>
      <div className="h-px bg-black w-full" />
      <p>{bio}</p>
    </motion.div>
  );
}
