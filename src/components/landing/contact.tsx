import SectionLayout from "../layout/section-layout";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";

export default function Contact() {
  return (
    <SectionLayout
      id="contact"
      title="Contact Us"
      text="Connect with Us: Let's Discuss Your Digital Marketing Needs"
    >
      <div className="rounded-4xl bg-grey relative flex items-center justify-between">
        <form className="space-y-4 lg:space-y-6 w-full lg:w-1/2 p-6 lg:px-15">
          <div className="flex flex-col gap-y-1">
            <label htmlFor="name">Name</label>
            <Input type="text" name="name" placeholder="Name" />
          </div>
          <div className="flex flex-col gap-y-1">
            <label htmlFor="email">Email</label>
            <Input type="text" name="email" placeholder="Email" />
          </div>
          <div className="flex flex-col gap-y-1">
            <label htmlFor="message">Message*</label>
            <Textarea className="h-48" placeholder="Message" />
          </div>
          <Button variant="black" type="button" className="w-full h-12">
            Send Message
          </Button>
        </form>
        <div className="hidden lg:block">
          <img src="/images/contact.png" alt="" />
        </div>
      </div>
    </SectionLayout>
  );
}
