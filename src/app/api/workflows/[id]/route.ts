import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        // Ensure params are available before resolving (Next.js 15+ reqs resolving params as async)
        const { id } = await params;
        const body = await request.json();
        const { action } = body;

        if (!action || (action !== 'view' && action !== 'like')) {
            return NextResponse.json({ error: 'Invalid action. Must be "view" or "like".' }, { status: 400 });
        }

        const dataToUpdate = action === 'view' ? { views: { increment: 1 } } : { likes: { increment: 1 } };

        // Connect to database and update
        const updatedWorkflow = await prisma.workflow.update({
            where: { id },
            data: dataToUpdate,
        });

        return NextResponse.json(updatedWorkflow);
    } catch (error) {
        console.error(`Failed to update workflow:`, error);
        return NextResponse.json({ error: 'Failed to update workflow' }, { status: 500 });
    }
}
