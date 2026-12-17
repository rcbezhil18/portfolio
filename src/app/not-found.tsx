import { ArrowRight } from "lucide-react";
import Btn from "@/components/motion/Btn";
import PageHead from "@/components/motion/PageHead";

export default function NotFound() {
  return (
    <div className="pb-32">
      <PageHead title="No show on this stage" lede="The page you asked for does not exist on ezhil.tech. These do:">
        <div className="flex flex-wrap gap-3">
          <Btn href="/" tone="brass" label="Home" icon={<ArrowRight className="go" aria-hidden="true" />} />
          <Btn href="/projects" label="Projects" />
          <Btn href="/resume" label="Resume" />
          <Btn href="/contact" label="Contact" />
        </div>
      </PageHead>
    </div>
  );
}
