import { getJobById } from "@/service/loginservice";

export default async function JobDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const vaga = await getJobById(id);
  return (
    <div>
      {vaga ? (
        <div>
          <h1>{vaga.title}</h1>
          <p>{vaga.company_name}</p>
          <p>{vaga.candidate_required_location}</p>
          <p>{vaga.salary}</p>
          <a href={vaga.url} target="_blank" rel="noopener noreferrer">
            Candidatar-se a vaga
          </a>
        </div>
      ) : (
        <p>Carregando detalhes da vaga...</p>
      )}
    </div>
  );
}
