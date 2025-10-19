import { ExternalLink, GithubIcon, User } from "lucide-react";
import { IUsuarioGitHub } from "../../utils/interfaces";

export default function GitHubProfile({ userGithub }: { userGithub: IUsuarioGitHub }) {
    return (
        <div className="flex max-md:flex-col justify-between items-center w-full bg-primary border-primary_text/30 border px-8 py-4 rounded-xl shadow-md">
            <img
                src={userGithub.avatar_url}
                alt="Github Avatar"
                className="w-16 h-16 object-cover rounded-full"
            />
            <div className="flex flex-col flex-1 mx-4 gap-2">
                <div className="flex max-md:flex-col items-center gap-4">
                    <h2 className="text-lg font-bold text-primary_text">{userGithub.name}</h2>
                    <a href={userGithub.url} target="_blank" rel="noopener noreferrer" className="bg-primary_text px-2 py-0.5 rounded-lg flex items-center gap-2 text-secondary text-xs hover:bg-secondary_text hover:scale-105 transition-all">
                        <p className="font-Iceland ">@ {userGithub.login}</p>
                        <ExternalLink size={10} />
                    </a >
                </div>
                <p className="text-xs text-secondary_text">{userGithub.bio}</p>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                    <GithubIcon className="text-primary_text size-4" />
                    <div className="h-3 w-1 rounded-full bg-primary_text"></div>
                    <p className="text-sm font-bold text-primary_text">{userGithub.repo}</p>
                    <p className="text-xs text-secondary_text">Repositórios</p>
                </div>
                <div className="flex items-center gap-2">
                    <User className="text-primary_text size-4" />
                    <div className="h-3 w-1 rounded-full bg-primary_text"></div>
                    <p className="text-sm font-bold text-primary_text">{userGithub.followers}</p>
                    <p className="text-xs text-secondary_text">Seguidores</p>
                </div>
            </div>
        </div >        
    );
}