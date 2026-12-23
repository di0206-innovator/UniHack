import { NextResponse } from 'next/server';
import { RAGAgent } from '@/lib/agents/rag-agent';
import { Product } from '@/types/product';
import { checkRateLimit, getClientIp } from '@/lib/security/rate-limit';

const MAX_QUERY_LENGTH = 2_000;
const MAX_PRODUCTS = 200;

export async function POST(req: Request) {
  const rate = checkRateLimit(`rag:${getClientIp(req)}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { success: false, error: 'Too many requests. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
    );
  }

  try {
    const body = await req.json();

    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Invalid request body' },
        { status: 400 }
      );
    }

    const { query, products } = body as { query?: unknown; products?: unknown };

    if (typeof query !== 'string' || !query.trim()) {
      return NextResponse.json(
        { success: false, error: 'Query must be a non-empty string' },
        { status: 400 }
      );
    }

    if (query.length > MAX_QUERY_LENGTH) {
      return NextResponse.json(
        { success: false, error: `Query exceeds maximum length of ${MAX_QUERY_LENGTH} characters` },
        { status: 400 }
      );
    }

    if (!Array.isArray(products)) {
      return NextResponse.json(
        { success: false, error: 'Products must be an array' },
        { status: 400 }
      );
    }

    if (products.length > MAX_PRODUCTS) {
      return NextResponse.json(
        { success: false, error: `Products array exceeds maximum of ${MAX_PRODUCTS} items` },
        { status: 400 }
      );
    }

    const result = await RAGAgent.queryCatalog(query.trim(), products as Product[]);

    return NextResponse.json({ success: true, ...result });
  } catch (error) {
    console.error('RAG API error:', error);
    return NextResponse.json(
      { success: false, error: 'Catalog query failed' },
      { status: 500 }
    );
  }
}
