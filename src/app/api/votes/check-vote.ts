import { NextResponse } from 'next/server';

export async function GET() {
	// TODO: Replace with actual vote checking logic
	return NextResponse.json({ valid: true });
}
