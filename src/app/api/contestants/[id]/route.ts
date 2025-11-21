import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
	// TODO: Replace with actual contestant detail logic
	const { id } = params;
	return NextResponse.json({ contestant: { id } });
}
