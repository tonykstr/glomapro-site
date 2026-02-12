import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // TODO: Send email or post to webhook (e.g., Slack, Notion, Airtable)
    // For now, just log and return success
    console.log('New application received:', data);

    return NextResponse.json(
      { success: true, message: 'Application received' },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid request' },
      { status: 400 }
    );
  }
}
