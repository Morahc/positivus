import { ArrowUpRight } from "lucide-react";
import { Button } from "../ui/button";
import SectionLayout from "../layout/section-layout";

const studies = [
  "For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.",
  "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.",
  "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.",
];

export default function CaseStudies() {
  return (
    <SectionLayout
      title="Case Studies"
      text=" Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies"
    >
      <div className="p-6 lg:p-15 rounded-2xl bg-dark flex flex-col lg:flex-row justify-between divide-y-2 lg:divide-y-0 lg:divide-x-2 text-white">
        {studies.map((study, idx) => (
          <div key={idx} className="space-y-2 lg:space-y-5 p-4">
            <p>{study}</p>
            <Button className="text-primary" variant="link">
              Learn more <ArrowUpRight />
            </Button>
          </div>
        ))}
      </div>
    </SectionLayout>
  );
}
