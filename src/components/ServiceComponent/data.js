import { MousePointerClick, Mail, Send, Clock } from "lucide-react";

export const WorkSectionData2 = {
  label: "Social Advertising",
  label2: "Whats the whole process?",
  btnText: "Connect with our experts",
  conversionText: "+335% Higher Conversions", // ✅ made dynamic
  workCardsData: [
    {
      number: "1",
      title: "Strategy",
      description:
        "We dive deep into audience specifics, choose optimal ad formats, and implement strategic split tests tailored to your brand's objectives.",
      steps: [
        {
          type: "box",
          icon: MousePointerClick,
          title: "Event:",
          message: "Customer has left an item or items in their shopping cart.",
        },
        {
          type: "box",
          icon: Mail,
          title: "Send Email:",
          message: "Looks like you forgot something...",
        },
        {
          type: "wait",
          icon: Clock,
          message: "wait an hour!",
        },
        {
          type: "box",
          icon: Send,
          title: "Drop SMS:",
          message: "As a valued customer....",
        },
        {
          type: "wait",
          message: "As a valued customer....",
        },
      ],
    },
    {
      number: "2",
      title: "Design",
      description:
        "Our designers craft visuals that grab attention and resonate with your target audience, ensuring consistent and compelling brand storytelling.",
    },
    {
      number: "3",
      title: "Launch",
      description:
        "Post-launch, we maintain a keen eye on the ads' performance, capturing real-time data to make any immediate tweaks required.",
        steps: [
        {
          type: "box",
          bg: "bg-sky-500",
          icon: MousePointerClick,
          title: "Event:",
          message: "Customer has left an item or items in their shopping cart.",
        },
        {
          type: "box",
          bg: "bg-sky-400",
          icon: Mail,
          title: "Send Email:",
          message: "Looks like you forgot something...",
        },
      ],
    },
    {
      number: "4",
      title: "Optimisation",
      description:
        "We rely on data as our guide. By analysing performance metrics, we make informed decisions, ensuring your ads get the best results.",
    },
  ],
};
