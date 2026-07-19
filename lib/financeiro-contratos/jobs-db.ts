import { prisma } from "@/lib/prisma";

export type FinancialContractJobInput = {
  jobModule: string;
  title: string;
  pec?: string | null;
  period?: string | null;
  payload?: Record<string, unknown>;
  files?: unknown[];
  result?: Record<string, unknown>;
};

export async function listFinancialContractJobs(jobModule?: string | null) {
  return prisma.financialContractJob.findMany({
    where: jobModule ? { jobModule } : undefined,
    orderBy: { createdAt: "desc" },
  });
}

export async function createFinancialContractJob(data: FinancialContractJobInput) {
  return prisma.financialContractJob.create({
    data: {
      jobModule: data.jobModule,
      title: data.title,
      pec: data.pec || null,
      periodRef: data.period || null,
      payload: data.payload || {},
      files: data.files || [],
      result: data.result || {},
      status: "PROCESSADO",
    },
  });
}
