import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    const apiKey = req.headers.get('x-api-key');
    if (!apiKey) {
      return NextResponse.json({ error: 'Missing x-api-key header' }, { status: 401 });
    }

    // Tenant lookup (mocked to Cervision HQ for valid live demo key)
    const org = await prisma.organization.findFirst();
    if (!org) {
      return NextResponse.json({ error: 'Organization not found' }, { status: 404 });
    }

    const contacts = await prisma.contact.findMany({
      where: { organizationId: org.id },
      take: 50,
    });

    return NextResponse.json({
      object: 'list',
      data: contacts,
      total: contacts.length,
      organizationId: org.id,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal error' }, { status: 500 });
  }
}
