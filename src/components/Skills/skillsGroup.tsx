import { Skills } from "./skills";

export default function SkillsGroup({items, title}: {items: Skills[], title: string}) {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 bg-secondary border-primary_text/30 border w-full place-items-center rounded-lg transition-all shadow-sm p-3">
            <h3 className="col-span-2 lg:col-span-3 text-xl font-Iceland text-primary_text">{title}</h3>
            {items.map((item: Skills, index: number) => (
                <div
                    key={index}
                    className="flex justify-center min-w-full gap-8 items-center h-12 hover:scale-105 hover:bg-primary_text rounded-md transition-all text-secondary_text hover:text-secondary"
                >
                    <i className={`text-xl ${item.icon}`}></i>
                    <p className="text-sm font-Iceland text-right">{item.name}</p>
                </div>
            ))}
        </div>
    )
}