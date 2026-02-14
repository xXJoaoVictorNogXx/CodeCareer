export async function getJobs() {
    const response = await fetch("https://remotive.com/api/remote-jobs")
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch jobs");
    }else {
      return data.jobs || [];
    }
}

export async function getJobById(id: string) {
    const response = await fetch(`https://remotive.com/api/remote-jobs?`);
    const data = await response.json();
    return data.jobs.find((job: any) => job.id == parseInt(id));
}