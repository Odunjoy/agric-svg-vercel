import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
    try {
        // Determine database connection flow:
        // This connects to PostgreSQL using the DATABASE_URL environment variable.
        // We fetch all workflows sorted by the number of likes, descending.
        const workflows = await prisma.workflow.findMany({
            orderBy: {
                likes: 'desc',
            },
        });

        return NextResponse.json(workflows);
    } catch (error) {
        console.error('Failed to fetch workflows:', error);
        return NextResponse.json({ error: 'Failed to fetch workflows' }, { status: 500 });
    }
}
