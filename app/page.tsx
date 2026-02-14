/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getJobs } from "@/service/loginservice";
import Link from "next/link";

export default async function dashboard() {
  const jobs = await getJobs();

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto mb-10">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-500">Encontre vagas de emprego</p>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
        {jobs.map((job: any) => (
          <Card
            key={job.id}
            className="w-full p-6 mb-4 lg:grid-cols-1 md:grid-cols-3 sm:grid-cols-4"
          >
            <div className="flex flex-col gap-4">
              <div>
                <h2 className="text-lg leading-tight font-semibold">
                  {job.title}
                </h2>
              </div>
              <div>
                <p>{job.company_name}</p>
              </div>
              <div>
                <p>{job.candidate_required_location}</p>
              </div>
              <div>
                <p>{job.salary}</p>
              </div>
              <div className="">
                <Button className="w-full flex ">
                  <Link href={job.url} target="_blank">
                    Candidatar-se a vaga
                  </Link>
                </Button>
                <Button>
                  <Link href={`/vaga/${job.id}`}>Detalhes da vaga</Link>
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </main>
  );
}
