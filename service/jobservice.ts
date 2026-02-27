import { Job } from "@/types/job";

export async function getJobs() {
    const response  = await fetch("https://apis.codante.io/api/job-board/jobs")
    const json = await response.json();
    const listaVagas = json.data;

    const jobs = listaVagas.map((vaga:Job) => {
        return {
            id: vaga.id,
            title: vaga.title,
            company: vaga.company,
            city: vaga.city,
            schedule: vaga.schedule,
            salary: vaga.salary,
            description: vaga.description,
            requirements: vaga.requirements,
            created_at: vaga.created_at,
            url: vaga.url
        }
    }) 

    console.log(jobs);
    return jobs;

}
