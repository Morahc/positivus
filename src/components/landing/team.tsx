import SectionLayout from "../layout/section-layout";
import TeamCard from "../team-card";
import { Button } from "../ui/button";

const team = [
  {
    name: "John Smith",
    title: "CEO and Founder",
    image: "/images/team/john-smith.png",
    bio: "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
  },
  {
    name: "Jane Doe",
    title: "Director of Operations",
    image: "/images/team/jane-doe.png",
    bio: "7+ years of experience in project management and team leadership. Strong organizational and communication skills",
  },
  {
    name: "Michael Brown",
    title: "Senior SEO Specialist",
    image: "/images/team/micheal-brown.png",
    bio: "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization",
  },
  {
    name: "Emily Johnson",
    title: "PPC Manager",
    image: "/images/team/emily-johnson.png",
    bio: "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis",
  },
  {
    name: "Brian Williams",
    title: "Social Media Specialist",
    image: "/images/team/brian-williams.png",
    bio: "4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement",
  },
  {
    name: "Sarah Kim",
    title: "Content Creator",
    image: "/images/team/sarah-kim.png",
    bio: "2+ years of experience in writing and editing Skilled in creating compelling, SEO-optimized content for various industries",
  },
];

export default function Team() {
  return (
    <SectionLayout
    id="team"
      title="Team"
      text="Meet the skilled and experienced team behind our successful digital marketing strategies"
    >
      <div className="space-y-10">
        <div className="grid lg:grid-cols-3 gap-5 lg:gap-10">
          {team.map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}
        </div>
        <Button variant="black">See all team</Button>
      </div>
    </SectionLayout>
  );
}
