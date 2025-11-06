import { NextResponse } from 'next/server';
import { runAgent } from '../../../lib/agent';
import type { AgentPayload } from '../../../lib/types';

function sanitizePayload(payload: Partial<AgentPayload>): AgentPayload {
  const marketingFocus = Array.isArray(payload.marketingFocus)
    ? payload.marketingFocus.map((item) => item.toLowerCase())
    : [];

  if (!payload.businessName || !payload.niche || !payload.targetAudience) {
    throw new Error('Missing required fields.');
  }

  return {
    businessName: payload.businessName.trim(),
    niche: payload.niche.trim(),
    targetAudience: payload.targetAudience.trim(),
    budget: payload.budget ?? 'Under $1,000',
    marketingFocus,
    fulfillmentPreference: payload.fulfillmentPreference ?? 'aliexpress',
    region: payload.region ?? 'us',
    tone: payload.tone ?? 'pragmatic',
    priorities: payload.priorities?.trim() ?? 'conversion'
  };
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const payload = sanitizePayload(data as Partial<AgentPayload>);
    const result = runAgent(payload);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 400 }
    );
  }
}
