
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "GERTRUDE EIBAN LOPATO",
  location: "Lodwar, Turkana County, Kenya",
  goals: [
    "Strengthen my software development and problem-solving skills",
    "Build practical technology solutions that address real-world challenges",
    "Gain hands-on experience in full-stack development",
    "Collaborate with other developers and continuously learn"
  ],
  githubUrl: "https://github.com/eibangertrude-dotcom",
};

function introduce(member: CohortMember): string {
  const goalList = member.goals.join(" and ");
  return `I'm ${member.name} from ${member.location}. I want to ${goalList}.`;
}

console.log(introduce(me));
