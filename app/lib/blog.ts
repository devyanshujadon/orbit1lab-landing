export const SITE_URL = "https://www.orbit1lab.com";

export type Section = {
  heading: string;
  paragraphs: string[];
  points?: string[];
};

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  sections: Section[];
  related: string[];
};

export const posts: Post[] = [
  {
    slug: "what-is-orbit1lab",
    title: "What is Orbit1Lab?",
    description:
      "Orbit1Lab, also called Orbit One Lab, is a software studio in Pune. We build AI-powered products for startups and hand over the code.",
    date: "2026-11-18",
    related: ["how-long-an-mvp-should-take", "you-should-own-the-code", "what-a-discovery-call-is-for"],
    sections: [
      {
        heading: "A studio, not a marketplace",
        paragraphs: [
          "Orbit1Lab is a software studio in Pune. We build AI-powered software for startups and growing teams: a first version of a product, an internal tool, or the next slice of something already in use.",
          "The people you talk to on the first call are the people who write the software. There is no account layer between you and the build, and there is no bench of unnamed freelancers swapped in after the proposal.",
        ],
      },
      {
        heading: "How the name is read",
        paragraphs: [
          "The wordmark is Orbit, a ring that stands in for the numeral 1, and Lab. Together that reads Orbit1Lab. Said aloud, it is Orbit One Lab. The site and the email live at orbit1lab.com.",
          "That spelling is easy to split. Some people write Orbit1 Lab, some say Orbit One, and some type the whole thing as one word. It is the same studio. We are not an electronics manufacturer, and we are not a marketing group that happens to use a similar name. We design and ship software.",
        ],
      },
      {
        heading: "What we actually build",
        paragraphs: [
          "Most of the work sits in four places. AI that is part of a workflow, not a chat box stuck on the homepage. Web applications people can rely on: portals, dashboards, the unglamorous product around a signup. Mobile when the product genuinely needs a pocket. And the path to production: a deploy you can repeat, not a server someone configured once and forgot.",
          "A support desk that drafts a reply and waits for a person. A document flow that extracts fields and shows them before anything is saved. An internal console with roles and an export. Those are the shapes we return to, because they are the shapes teams ask for once the demo is over.",
        ],
      },
      {
        heading: "How an engagement runs",
        paragraphs: [
          "It starts with a 30-minute call. If the problem and the fit are real, we write a scope: milestones, a short stack, and a timeline you can hold us to. A focused MVP often lands in 2–8 weeks. Larger products run as phases, each with something you can click.",
          "You see a weekly demo and a short written status. Scope changes are agreed before the new work starts, so the date and the fee do not drift in silence. Pricing is in USD. The ranges on the site are a starting point. The quote follows the scope, not the other way around.",
          "On paid project work, the repository, the relevant credentials, and the notes for the next engineer transfer to you. A light retainer is optional after launch. It is not a condition of getting your own code.",
        ],
      },
      {
        heading: "Who it is for",
        paragraphs: [
          "Founders who need a first version they can put in front of users, and product teams who need a piece of software their next hire can extend. We work with clients outside India. Calls are scheduled across time zones, and the week is not built around a standing meeting.",
          "If the detail is sensitive, we will sign a mutual NDA before the second conversation. If we are the wrong team, we will say so on the first call.",
        ],
      },
    ],
  },
  {
    slug: "ai-features-worth-shipping",
    title: "AI features worth shipping",
    description:
      "Which AI features belong in a first release, and which ones should wait until you can measure them. From the Orbit1Lab studio.",
    date: "2026-11-04",
    related: ["fixed-milestones-weekly-demos", "how-long-an-mvp-should-take", "what-is-orbit1lab"],
    sections: [
      {
        heading: "Start from the job, not the model",
        paragraphs: [
          "A lot of AI work dies between a notebook and a product. Someone adds a chat box, calls it a strategy, and leaves retrieval, review, cost, and a way to tell if the answer was wrong for a later quarter.",
          "At Orbit1Lab we ask a plainer question first. What is the person doing today, and where does the software save them time without taking the decision away? If we cannot point at that step, we do not start by picking a model.",
        ],
      },
      {
        heading: "Three shapes that usually earn a place",
        paragraphs: [
          "These are the features we will put in a first release, because the failure mode is visible and a person stays in the loop.",
        ],
        points: [
          "Drafts, not autopilot. A support reply, a summary, a first pass at a ticket. The person sends it. The model does not.",
          "Extraction with a check. Upload a document, pull the fields, show them, let someone correct the row before it is stored.",
          "Retrieval over a corpus you actually have. A knowledge base, a policy set, your own docs. Not the open internet, and not a prompt that hopes the model remembers.",
        ],
      },
      {
        heading: "What we will not lead with",
        paragraphs: [
          "A public chatbot with no eval set, no cost ceiling, and no path to a human is a support incident waiting for a launch day. An agent that can write to production systems before anyone has watched it fail safely is the same idea with more permissions.",
          "We will build those later if the product needs them. We will not make them the milestone you bet the company on in week two. The first milestone should be a workflow a colleague can use on a Tuesday, with a log of what the model proposed and what the person accepted.",
        ],
      },
      {
        heading: "Put the boring parts in the scope",
        paragraphs: [
          "The model call is the small part. The scope has to name the source of truth, what happens when the model is wrong, how a person overrides it, and what you will look at after a week of real use. Latency and cost belong in that list. If a draft costs more than the time it saves, it is not a feature.",
          "That is also why these pieces fit a fixed milestone. “Add AI” is not a deliverable. “Draft a reply from these articles, show the sources, and let an agent edit before send” is.",
        ],
      },
    ],
  },
  {
    slug: "fixed-milestones-weekly-demos",
    title: "Fixed milestones and weekly demos",
    description:
      "How Orbit1Lab keeps a build on track: a milestone you can click, a weekly demo, and scope changes agreed before the work starts.",
    date: "2026-10-21",
    related: ["what-a-discovery-call-is-for", "how-long-an-mvp-should-take", "you-should-own-the-code"],
    sections: [
      {
        heading: "A milestone is something you can use",
        paragraphs: [
          "A milestone is not a percentage and it is not a slide. It is a slice of the product you can open: sign in and create the thing, see the week’s numbers, upload a file and get a checked result. If we cannot demo it, it is not done.",
          "We write those slices down before the build starts. Each one has a date and a short description of what “done” means. The stack stays short on purpose. A new tool is a decision, not a default.",
        ],
      },
      {
        heading: "The week has two artifacts",
        paragraphs: [
          "Once a week you see the software, not a status deck. The demo is the build on a real environment, with the path we actually finished. Next to it is a short note: what shipped, what is next, and what is blocked.",
          "That note is how a project stays honest when a call gets moved. You should be able to read it without us in the room and know whether the date still holds.",
        ],
      },
      {
        heading: "Scope changes before the work, not after",
        paragraphs: [
          "New ideas show up. They should. The rule is that a change to scope is agreed before anyone starts it. Sometimes that means the date moves. Sometimes a later milestone gives something up. Sometimes the idea waits.",
          "What we will not do is absorb the change quietly and then explain the slip at the end. The timeline is only useful if both sides can see what it is made of.",
        ],
      },
      {
        heading: "What “on track” means",
        paragraphs: [
          "On track does not mean nothing changed. It means the current milestone is still the one we named, the demo matches that milestone, and any change has a decision attached. If a week produces no software, the note should say why, in one paragraph, not in a chart.",
          "This is also why we keep the group small. A weekly demo with the people writing the code is a different meeting from a weekly demo performed for them.",
        ],
      },
    ],
  },
  {
    slug: "what-a-discovery-call-is-for",
    title: "What a discovery call is for",
    description:
      "A 30-minute Orbit1Lab call is there to test the problem, the fit, and a rough timeline. Here is what to bring, and what you should leave with.",
    date: "2026-10-07",
    related: ["how-long-an-mvp-should-take", "fixed-milestones-weekly-demos", "what-is-orbit1lab"],
    sections: [
      {
        heading: "Thirty minutes, and no deck",
        paragraphs: [
          "The first conversation is 30 minutes. We do not open with a capabilities presentation. We want the problem as you feel it this month: who is blocked, what it costs, and what you have already tried.",
          "You do not need a specification. A few sentences, a screenshot, or a walk through the current tool is enough. If the detail is sensitive, say so and we will sign a mutual NDA before going further.",
        ],
      },
      {
        heading: "What we are deciding",
        paragraphs: [
          "Three questions, in this order. Is the problem sharp enough to build against? Are we the right team for it? Is there a first slice that fits a timeline you can actually use?",
          "Sometimes the answer to the second question is no. The work might be a configuration of a product you already pay for. It might need a specialist we are not. It might be three products pretending to be one. We would rather say that on the call than discover it in week four.",
        ],
      },
      {
        heading: "What you should leave with",
        paragraphs: [
          "A plain read on whether a build makes sense, one or two ways to cut a first version, and a timeline ballpark. Not a contract, and not a fake precision estimate for a product nobody has scoped.",
          "If we continue, the next step is a written scope: milestones, a short stack, and a quote in USD. The ranges on the site are there so the ballpark is not a surprise. The number in the scope is the one that counts.",
        ],
      },
      {
        heading: "What helps the call",
        paragraphs: [
          "Bring the constraint you actually have. A date you cannot miss, a system we must talk to, a budget band, a teammate who will own it after we leave. Those change the shape of the first milestone more than a feature list does.",
        ],
        points: [
          "Who uses this in the first month, and what they do today instead.",
          "What must be true for you to call the first version a success.",
          "What is explicitly out of scope, even if it is tempting.",
        ],
      },
    ],
  },
  {
    slug: "you-should-own-the-code",
    title: "You should own the code",
    description:
      "On a paid Orbit1Lab project, the repository and the relevant credentials transfer to you. What that includes, and what to ask any studio before you start.",
    date: "2026-09-23",
    related: ["fixed-milestones-weekly-demos", "how-long-an-mvp-should-take", "what-is-orbit1lab"],
    sections: [
      {
        heading: "Ownership is the default, not a favour",
        paragraphs: [
          "If you paid for the project, the source code should be yours. That sounds obvious. It is still the point that gets blurred in a statement of work: a shared repository you cannot administer, a cloud account in the studio’s name, a deploy only one contractor can repeat.",
          "On paid Orbit1Lab project work, the repository, the relevant credentials, and the notes a next engineer needs transfer to you. A retainer after launch is optional. It is not how we keep the keys.",
        ],
      },
      {
        heading: "What should move across",
        paragraphs: [
          "“The code” is incomplete if the product cannot be run. A proper handoff names the things the next person will actually touch.",
        ],
        points: [
          "The repository, with history, and admin rights in an account you control.",
          "Production and staging access, or a written path to create them in your own cloud.",
          "How to deploy, how to roll back, and where the logs and errors go.",
          "The environment variables and third-party accounts the app needs, handed over rather than described from memory.",
          "A short document for the next hire: what the system is, what it refuses to do, and where not to “just quickly” change something.",
        ],
      },
      {
        heading: "What ownership does not mean",
        paragraphs: [
          "Owning the repository does not mean the software maintains itself. Dependencies age. A vendor changes an API. Someone still has to watch it. That can be your team, or a light retainer, or another engineer you hire later. The point of the handoff is that you can choose.",
          "It also does not mean every experiment and every dead branch is a product. We hand over the software we agreed to build, in a state that matches the last accepted milestone, not a scrap folder.",
        ],
      },
      {
        heading: "Ask this before you sign",
        paragraphs: [
          "Ask any studio, including us, to say it in writing before the project starts. Who owns the repository on day one? What, exactly, transfers at the end? What stays licensed from a third party? If the answer is vague, the price is not the only number that matters.",
        ],
      },
    ],
  },
  {
    slug: "how-long-an-mvp-should-take",
    title: "How long an MVP should take",
    description:
      "A focused MVP often takes 2–8 weeks. Here is what has to be true for that range to hold, and what to leave out of the first release.",
    date: "2026-09-09",
    related: ["what-a-discovery-call-is-for", "fixed-milestones-weekly-demos", "ai-features-worth-shipping"],
    sections: [
      {
        heading: "The range, and the condition on it",
        paragraphs: [
          "A focused MVP often lands in 2–8 weeks. Smaller first versions, the kind we price as a starter, are often closer to 2–6. That is not a promise for every idea that can be described in a paragraph. It holds when the first release is one job for one kind of user, and when “done” was written down before the build.",
          "Larger products do not shrink to fit the sentence. They run in phases. Each phase is its own milestone, with a date, instead of a six-month block called version one.",
        ],
      },
      {
        heading: "What fits in a first version",
        paragraphs: [
          "One path a real user can finish. Sign up, do the core action, see the result, and come back tomorrow. The admin view that person needs, not every report the company might want in a year. Auth that matches how you actually let people in. A deploy you can repeat. Notes so someone else can run it.",
          "If AI is part of the product, the first version should include the review step and the source of the answer. It should not include every model, every channel, and a promise that the system is autonomous.",
        ],
      },
      {
        heading: "What blows the date",
        paragraphs: [
          "The date slips when the first version is secretly three products, or when a new integration appears every Friday, or when “we will know it when we see it” is the spec. It also slips when the stack is chosen to be interesting rather than to be finished.",
          "None of that is a reason to hide the slip. A change is either in the current milestone, in a later one, or out. Deciding that in the week it appears is what keeps 2–8 weeks from becoming a mood.",
        ],
      },
      {
        heading: "How to tell if the estimate is real",
        paragraphs: [
          "Ask what the first demo will show, in the second week, on a URL. Ask which features are named as out of scope. Ask what happens when you add one. A studio that can answer those is estimating the work. A studio that can only repeat “it depends” has not looked at it yet.",
          "We would rather give you a smaller first milestone than a short number wrapped around an unbounded list. The point of an MVP is to learn from software in use, not to finish the company in a month.",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function readingMinutes(post: Post) {
  const text = [
    post.description,
    ...post.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.points ?? []),
    ]),
  ].join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.round(words / 220));
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
