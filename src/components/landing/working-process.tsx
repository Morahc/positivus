import SectionLayout from "../layout/section-layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";

const processes = [
  {
    step: "01",
    title: "Consultation",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
  },
  {
    step: "02",
    title: "Research and Strategy Development",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
  },
  {
    step: "03",
    title: "Implementation",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
  },
  {
    step: "04",
    title: "Monitoring and Optimization",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
  },
  {
    step: "05",
    title: "Reporting and Communication",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
  },
  {
    step: "06",
    title: "Continual Improvement",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
  },
];

export default function WorkingProcess() {
  return (
    <SectionLayout
      title="Our Working Process"
      text="Step-by-Step Guide to Achieving Your Business Goals"
    >
      <Accordion type="single" className="space-y-7.5" collapsible>
        {processes.map((process) => (
          <AccordionItem key={process.step} value={process.title}>
            <AccordionTrigger>
              <h1 className="text-3xl lg:text-5xl flex items-center gap-4">
                {process.step}
                <span className="text-lg lg:text-3xl"> {process.title}</span>{" "}
              </h1>
            </AccordionTrigger>
            <AccordionContent className="lg:text-lg">{process.description}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </SectionLayout>
  );
}
