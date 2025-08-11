import { motion, useInView, type HTMLMotionProps } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface SectionLayoutProps extends Omit<HTMLMotionProps<"section">, "ref"> {
  title: string;
  text: string;
  className?: string;
}

export default function SectionLayout({
  title,
  text,
  className,
  children,
  ...rest
}: SectionLayoutProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });


  return (
    <motion.section
      ref={ref}
      className={cn("space-y-8 pt-24 lg:pt-30", className)}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            delayChildren: 0.2,
            staggerChildren: 0.1, 

          },
        },
      }} 
      initial="hidden"
      animate={isInView ? "visible" : "hidden"} 
      {...rest}
    >
      <motion.div
        className="flex flex-col lg:flex-row gap-3 lg:gap-10 lg:items-center"
      >
        <motion.h2
          className="bg-primary px-1 rounded-xl w-fit"
          variants={{
            hidden: { y: 20, opacity: 0 },
            visible: {
              y: 0,
              opacity: 1,
              transition: {
                type: "spring",
                stiffness: 100,
                damping: 10,
              },
            },
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {title}
        </motion.h2>
        <motion.p
          className="lg:w-1/2"
          variants={{
            hidden: { y: -20, opacity: 0 },
            visible: {
              y: 0,
              opacity: 1,
              transition: {
                type: "spring",
                stiffness: 100,
                damping: 10,
              },
            },
          }}
        >
          {text}
        </motion.p>
      </motion.div>
      <motion.div
        variants={{
          hidden: { y: 20, opacity: 0 },
          visible: {
            y: 0,
            opacity: 1,
            transition: {
              type: "spring",
              stiffness: 100,
              damping: 10,
            },
          },
        }}
      >
        {children}
      </motion.div>
    </motion.section>
  );
}
