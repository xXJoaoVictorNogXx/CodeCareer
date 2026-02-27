/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getJobs } from "@/service/jobservice";
import { Job } from "@/types/job";
import Link from "next/link";

export default async function dashboard() {
  const jobs = await getJobs();

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">Vagas de Emprego</h1>
      <div>
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-6">
          {jobs.map((job: Job) => (
            <Card key={job.id} className="p-4">
              <h2 className="text-lg font-semibold">{job.title}</h2>
              <p className="text-sm text-gray-500">{job.company}</p>
              <p className="text-sm">{job.description}</p>
              <Button className="mt-4 hover:bg-blue-600">
                <Link href={`/vaga/${job.id}`}>Ver Detalhes</Link>
              </Button>
            </Card>
          ))}
        </div>
        <div></div>
      </div>
    </main>
  );
}
