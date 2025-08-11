import { motion } from "motion/react";

import { Input } from "@/components/ui/input";
import { Button } from "./ui/button";
import Logo from "@/assets/Logo";

export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-10 p-6 lg:p-14 rounded-t-4xl space-y-3 lg:space-y-6">
      <div className="flex flex-col lg:flex-row justify-between gap-2">
        <div className="flex items-center gap-2">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            <Logo />
          </motion.div>
          <h1>Postivus</h1>
        </div>

        <div className="flex items-center gap-4 text-primary text-sm has-[>span]:cursor-pointer">
          <span>LinkedIn</span>
          <span>Facebook</span>
          <span>Twitter</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2 lg:space-y-4">
          <h4 className="bg-primary text-black w-fit rounded">Contact us:</h4>
          <p>Email: info@positivus.com</p>
          <p>Phone: 555-567-8901</p>
          <div>
            <p>Address: 1234 Main St</p>
            <p>Moonstone City, Stardust State 12345</p>
          </div>
        </div>

        <div className="rounded-2xl bg-dark lg:px-10 lg:py-14 flex flex-col md:flex-row items-center gap-5">
          <Input
            placeholder="Email"
            className="flex-2 lg:flex-1 bg-transparent lg:h-17 border border-white placeholder:text-white placeholder:txt-sm lg:placeholder:text-lg px-4 lg:px-8 py-2 lg:py-6 text-sm lg:text-lg"
          />
          <Button className="flex-1 w-full">Subscribe to news</Button>
        </div>
      </div>

      <hr />

      <div className="flex gap-4">
        <p>© 2023 Positivus. All Rights Reserved.</p>
        <p className="underline">Privacy Policy</p>
      </div>
    </footer>
  );
}
