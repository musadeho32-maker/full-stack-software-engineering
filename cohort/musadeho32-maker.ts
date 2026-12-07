interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Musa Deho Sungula",
  location: "Kakuma, Kenya",
  goals: [
    "Become a skilled full-stack software engineer",
    "Build responsive web applications",
    "Learn mobile app development",
    "Create software that solves real-world problems",
    "Work with clients and teams internationally"
  ],
  githubUrl: "https://github.com/musadeho32-maker"
};

function introduce(member: CohortMember): string {
  const goals = member.goals.join(", ");
  const github = member.githubUrl
    ? ` GitHub: ${member.githubUrl}`
    : "";

  return `Hello! My name is ${member.name}, and I am based in ${member.location}. My goals are to ${goals}.${github}`;
}

console.log(introduce(member));
