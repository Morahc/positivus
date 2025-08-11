import SectionLayout from "../layout/section-layout";
import ServiceCard from "../service-card";
import { Button } from "../ui/button";

const services = [
  {
    title: "Search engine optimization",
    image: "/images/seo.png",
    bg: "bg-grey",
    color: "text-black",
  },
  {
    title: "Pay-per-click advertising",
    image: "/images/pay-per-click.png",
    bg: "bg-primary",
    color: "text-black",
  },
  {
    title: "Social Media Marketing",
    image: "/images/smm.png",
    bg: "bg-dark",
    color: "text-white",
  },
  {
    title: "Email Marketing",
    image: "/images/email-marketing.png",
    bg: "bg-grey",
    color: "text-black",
  },
  {
    title: "Content Creation",
    image: "/images/content-creation.png",
    bg: "bg-primary",
    color: "text-black",
  },
  {
    title: "Analytics and Tracking",
    image: "/images/analytics.png",
    bg: "bg-dark",
    color: "text-white",
  },
];

export default function Services() {
  return (
    <SectionLayout
      id="services"
      title="Services"
      text=" At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:"
    >
      <div className="space-y-6 lg:space-y-10">
        <div className="grid md:grid-cols-2 gap-6 lg:gap-10">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>

        <div className="relative p-6 lg:p-15 rounded-2xl bg-grey flex justify-between">
          <div className="space-y-3 lg:space-y-6">
            <h3>Let’s make things happen</h3>
            <p className="max-w-2/3">
              Contact us today to learn more about how our digital marketing services can help your
              business grow and succeed online.
            </p>
            <Button>Get your free proposal</Button>
          </div>
          <div className="absolute right-0 top-0 bottom-0 hidden lg:block">
            <img src="/images/proposal.png" alt="Proposal" className="" />
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
