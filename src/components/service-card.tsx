import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react"

import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  title: string;
  image: string;
  bg: string;
  color: string;
};

export default function ServiceCard({ title, image, bg, color }: ServiceCardProps) {
  return (
    <motion.div
      className={cn(
        "p-6 lg:p-[50px] flex items-center gap-6 border border-black shadow-b rounded-4xl",
        bg
      )}
    >
      <div className="space-y-4 lg:space-y-8">
        <h3 className="bg-primary text-black w-fit">{title}</h3>
        <Button className={cn("group ", color)} variant="link">
          <span
            className={`size-6 lg:size-10 rounded-full flex items-center justify-center bg-dark border ${
              color == "text-white" ? "border-white" : "border-dark"
            }`}
          >
            <ArrowUpRight className="size-5 lg:size-9 text-primary group-hover:rotate-45 transition-transform" />
          </span>{" "}
          Learn more
        </Button>
      </div>
      <div className="size-30 lg:size-full">
        <img className="max-w-full max-h-full" src={image} alt={title} />
      </div>
    </motion.div>
  );
}
