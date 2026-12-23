import { NextResponse } from 'next/server';
import { ExtractionRequest } from '@/types/product';
import { WorkflowOrchestrator } from '@/lib/agents/orchestrator';
import { checkRateLimit, getClientIp } from '@/lib/security/rate-limit';

const MAX_CONTENT_LENGTH = 200_000;

export async function POST(req: Request) {
  const rate = checkRateLimit(`extract:${getClientIp(req)}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { success: false, error: 'Too many requests. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
    );
  }

  try {
    const body: ExtractionRequest = await req.json();

    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Invalid request body' },
        { status: 400 }
      );
    }

    if (
      (body.content !== undefined && typeof body.content !== 'string') ||
      (body.fileName !== undefined && typeof body.fileName !== 'string') ||
      (body.sampleId !== undefined && typeof body.sampleId !== 'string')
    ) {
      return NextResponse.json(
        { success: false, error: 'Invalid field types in extraction request' },
        { status: 400 }
      );
    }

    if (!body.content && !body.fileName && !body.sampleId) {
      return NextResponse.json(
        { success: false, error: 'Extraction request requires content, fileName, or sampleId' },
        { status: 400 }
      );
    }

    if (body.content && body.content.length > MAX_CONTENT_LENGTH) {
      return NextResponse.json(
        { success: false, error: `Content exceeds maximum length of ${MAX_CONTENT_LENGTH} characters` },
        { status: 400 }
      );
    }

    const { product, results, totalTimeMs } = await WorkflowOrchestrator.runPipeline(body);

    return NextResponse.json({
      product,
      agentResults: results,
      executionTimeMs: totalTimeMs,
      modelUsed: 'Forge 8-Agent Orchestration System',
      success: true
    });
  } catch (error) {
    console.error('Workflow Orchestrator API error:', error);
    return NextResponse.json(
      { success: false, error: 'Extraction pipeline failed' },
      { status: 500 }
    );
  }
}
