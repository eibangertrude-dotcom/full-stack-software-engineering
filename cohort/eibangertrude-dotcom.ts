
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "GERTRUDE EIBAN LOPATO",
  location: "Lodwar, Turkana County, Kenya",
  goals: [
    "Strengthen my software development and problem-solving skills",
    "Build practical technology solutions that address real-world challenges",
    "Gain hands-on experience in full-stack development",
    "Collaborate with other developers and continuously learn"
  ],
  githubUrl: "https://github.com/eibangertrude-dotcom"
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}. My goals are to ${member.goals.join(", ")}, and my GitHub profile is ${member.githubUrl}.`;
}

console.log(introduce(member));
