import { NextResponse } from "next/server";

import { generateGeminiCompletion } from "@/lib/ai/gemini";

function fallbackAnalysis(result: any) {
  const analysis = result?.aiContractAnalysis;
  const financial = result?.resultado || {};
  const margin = Number(financial.margem || 0) * 100;

  return [
    analysis?.diagnosis ||
      "O contrato precisa ser analisado com foco em receita, custo total, contas estimadas e risco de margem.",
    `Margem preliminar: ${margin.toFixed(1).replace(".", ",")}%. Resultado: ${Number(
      financial.resultado || 0,
    ).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}.`,
    "Priorize a validação das contas estimadas, verifique fornecedores recorrentes e compare a provisão com o histórico antes do fechamento.",
  ].join("\n\n");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = body?.result;

    if (!result) {
      return NextResponse.json({
        success: false,
        error: "Resultado financeiro não informado.",
      });
    }

    const prompt = `
Você é um analista sênior de gestão financeira de contratos industriais.
Analise o JSON abaixo e gere um parecer executivo, objetivo e rastreável.

Responda com:
1. Diagnóstico da saúde do contrato.
2. Principais riscos financeiros.
3. Contas ou fatores que exigem validação.
4. Ações gerenciais recomendadas.
5. Mensagem curta para gerente/diretor.

JSON:
${JSON.stringify(result).slice(0, 20000)}
`.trim();

    const aiResponse = await generateGeminiCompletion({
      prompt,
      systemPrompt:
        "Você é o motor de IA do EQUATEC Contracts, especializado em provisão, EBITDA, margem, desvios e gestão executiva de contratos.",
      module: "FINANCEIRO_CONTRATOS",
      action: "CONTRACT_AI_ANALYSIS",
      temperature: 0.3,
    });

    if (aiResponse.success && aiResponse.content) {
      return NextResponse.json({
        success: true,
        source: "gemini",
        content: aiResponse.content,
      });
    }

    return NextResponse.json({
      success: true,
      source: "fallback",
      content: fallbackAnalysis(result),
      warning: aiResponse.error,
    });
  } catch (error) {
    return NextResponse.json({
      success: true,
      source: "fallback",
      content: "Não foi possível acionar a IA externa agora. Use os KPIs, alertas e contas estimadas para revisar margem, EBITDA e risco de fechamento.",
      warning: error instanceof Error ? error.message : "Erro desconhecido.",
    });
  }
}
