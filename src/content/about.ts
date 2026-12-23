export const about = {
  introduction: "I’m a software developer and automation architect, and I work directly with business owners. We look at how the company operates and decide what to change. I design, build and integrate the software to put it into practice, and can keep maintaining and improving it as the business changes.",
  story: [
    "I started running a business at a young age. That gave me firsthand experience of what it takes to keep work moving day to day. After an injury led me to leave school, I began working and taught myself software development while taking on my first projects.",
    "Running a business still shapes how I approach software. I look at who will use it every day, what they need to get done and who will be responsible for keeping it running.",
  ],
  perspective: [
    "I start with a real example from your team. We follow a customer enquiry, an order or an approval through the tools you use and look for delays, repeated data entry and steps that require manual follow-up.",
    "Then we decide what’s worth changing and in what order. That might mean improving how customers find and buy from you, simplifying a process or building a system your existing tools can’t provide.",
  ],
  collaboration: [
    { title: "Agree on priorities", text: "We decide what to improve first, what to deliver and how we’ll assess whether it’s working." },
    { title: "Build and test with your team", text: "I share working software as it takes shape. We test it with real examples and refine it based on your team’s feedback." },
    { title: "Plan beyond launch", text: "We agree who will run the system and can plan ongoing support and improvements around your needs." },
  ],
  /* Same order and names as the shared service content. */
  services: [
    { slug: "custom-software", text: "Give your team one place to manage work, customers and the information they need." },
    { slug: "automation-ai", text: "Connect your tools and reduce routine work, with people making the decisions that need their judgment." },
    { slug: "web-development", text: "Help customers understand what you offer, get in touch or buy." },
  ],
} as const;
