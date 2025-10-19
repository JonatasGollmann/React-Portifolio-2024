import MainTittle from "../Titles/MainTittle";
import SkillsGroup from "./skillsGroup";

const linguagens = [
  { id: 3, name: "JavaScript", icon: "devicon-javascript-plain" },
  { id: 4, name: "TypeScript", icon: "devicon-typescript-plain" },
  { id: 5, name: "Svelte", icon: "devicon-svelte-plain" },
  { id: 6, name: "React", icon: "devicon-react-original" },
  { id: 7, name: "Python", icon: "devicon-python-plain" },
  { id: 8, name: "Taildwind", icon: "devicon-tailwindcss-plain" },
  { id: 9, name: "Ember", icon: "devicon-ember-original-wordmark" },
  { id: 10, name: "Vue", icon: "devicon-vuejs-plain" },
];

const ferramentas = [
  { id: 1, name: "Figma", icon: "devicon-figma-plain" },
  { id: 2, name: "Photoshop", icon: "devicon-photoshop-plain" },
  { id: 3, name: "VS Code", icon: "devicon-vscode-plain" },
  { id: 4, name: "GitHub", icon: "devicon-github-plain" },
  { id: 5, name: "Git", icon: "devicon-git-plain" },
];

export interface Skills {
  id: number;
  name: string;
  icon: string;
}

export default function Skills() {
  return (
    <div className="flex flex-col container justify-center gap-4 mb-28 px-8 lg:px-32">
      <MainTittle text="Habilidades" number="02." />
      <div className="flex flex-1 gap-8 flex-col lg:flex-row">
        <SkillsGroup title="Linguagens | Frameworks" items={linguagens} />
        <SkillsGroup title="Ferramentas" items={ferramentas} />
      </div>
    </div>
  );
}
