import bg from "../assets/page.jpg";
import { Button } from "./ui/Button";

import DecryptedText from "../components/ui/DecryptedText";
export const Hero = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-15">
      <p className="bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#3B3B3B_0%,#888787_12.61%,#FFFFFF_50%,#888787_80%,#3B3B3B_100%)] bg-clip-text text-transparent max-w-2xl text-5xl  text-center mx-auto">
        Secure Your Communications with{" "}
        <span>
          <DecryptedText
            text="Quantam Encryption"
            animateOn="view"
            revealDirection="center"
            speed={70}
            maxIterations={20}
          />
        </span>
      </p>

      <p className="max-w-2xl mx-auto text-center  text-neutral-500 ">
        Experience unbreakable security powered by{" "}
        <span className="text-neutral-200 font-semibold">
          Quantum Key Distribution (QKD)
        </span>{" "}
        technology. Your messages are protected by the laws of physics.
      </p>

      <Button>Start Mailing</Button>

      <div className="mask-b-from-55% relative  mt-8 overflow-hidden px-2">
        <div className="inset-shadow-2xs ring-background  bg-background relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-neutral-400 p-4 shadow-lg shadow-zinc-950/15 ring-1">
          <img
            className="bg-background aspect-15/8 relative hidden rounded-2xl dark:block"
            src={bg}
            alt="app screen"
            width="2700"
            height="1440"
          />
        </div>
      </div>

    </div>
  );
};
