interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Sadiki Amuri",
  location: "Nairobi, Kenya",
  goals: [
    "Master full-stack software engineering",
    "Build and publish mobile applications on the Google Play Store",
  ],
  githubUrl: "https://github.com",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${member.goals.join(" and ")}.`;
}

console.log(introduce(me));
