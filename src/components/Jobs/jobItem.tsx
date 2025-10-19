import { Briefcase, CalendarDays } from "lucide-react";
import { Jobs } from "./jobs";

export default function JobItem({jobs}: {jobs: Jobs[]}) {
    return (
        <>
        {jobs.map((job:Jobs, index: number) => (
          <div key={index} className="max-lg:mx-4 max-w-4xl p-4 md:p-8 flex max-md:flex-col justify-between relative items-center rounded-xl shadow-md border-primary_text/30 bg-secondary border hover:border-primary_text transition-all overflow-hidden">
            
            <section className="z-10 flex justify-between flex-1 flex-col h-full max-lg:gap-2">
              <div className="flex flex-col gap-4">
                <div className="flex gap-4 w-full items-center">
                  <img src={job.imageUrl} alt="" className="h-12 object-cover" />
                  <div className="bg-primary_text w-0.5 rounded-full h-8" />
                  <h2 className="lg:text-lg font-bold text-primary_text">{job.title}</h2>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-primary_text  text-sm font-Iceland">
                    <Briefcase size={14}/>
                    <div className="h-1 w-1 bg-primary_text rounded-full"></div>
                    <h3>{job.company}</h3>
                  </div>
                  <div className="flex items-center gap-2 text-primary_text text-sm font-Iceland">
                    <CalendarDays size={14}/>
                    <div className="h-1 w-1 bg-primary_text rounded-full"></div>
                    <h3>{job.period}</h3>
                  </div>
                </div>
              </div>
              <div className="flex flex-col md:w-2/4">
                <p className="text-xs text-justify text-secondary_text mt-2">{job.description}</p>
              </div>
            </section>
            <section className="z-10 md:w-2/5 text-secondary_text">
              <ul className="pl-5 text-sm flex max-md:mt-4 flex-col gap-1">
                {job.atribuitions.map((atribuitions) => (
                  <div className="flex gap-2 text-xs">
                    <p className="font-Iceland">:)</p>
                    <li key={atribuitions}>{atribuitions}</li>
                  </div>
                ))}
              </ul>
            </section>
            
          </div>
          
        ))}
        </>
    )
}
