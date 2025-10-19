import { useEffect, useState } from "react";
import { ReposData, UserData } from "../../utils/githubData";
import { IRepositorioGitHub, IUsuarioGitHub } from "../../utils/interfaces";
import MainTittle from "../Titles/MainTittle";
import GitHubProfile from "./githubProfile";
import GitHubCard from "./githubCard";

export function GitHub() {
  const [userGithub, setUserGithub] = useState({} as IUsuarioGitHub);
  const [reposGithub, setReposGithub] = useState([] as IRepositorioGitHub[]);
  useEffect(() => {
    async function getUserData() {
      const user = await UserData();
      const repos = await ReposData();
      if (user) {
        setUserGithub(user);
      }
      if (repos) {
        setReposGithub(repos);
      }
    }
    getUserData();
  }, []);

  return (
    <div className="flex justify-center w-full bg-secondary text-secondary_text gap-4 pt-8" id="projects">
      <div className="container px-8 lg:px-32 flex flex-col justify-center gap-4 mb-28">
        <MainTittle text="GitHub" number="04" />
        <GitHubProfile userGithub={userGithub} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reposGithub.map((repo: IRepositorioGitHub) => (
            <GitHubCard key={repo.id} repo={repo} />
          ))}
        </div>
      </div>
    </div>
  );
}
