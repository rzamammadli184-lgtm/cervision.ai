import { NextResponse } from 'next/server';
import { CampaignEngine } from '@/lib/campaign-engine';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { campaignId, memberId, newScore } = body;

    if (!campaignId || !memberId || typeof newScore !== 'number') {
      return NextResponse.json(
        { error: 'Invalid parameters. campaignId, memberId, and newScore are required.' },
        { status: 400 }
      );
    }

    const success = await CampaignEngine.updateProgress(campaignId, memberId, newScore);

    // Fetch updated participant and any generated promotion events
    const participant = await prisma.campaignParticipant.findUnique({
      where: { campaignId_memberId: { campaignId, memberId } },
      include: {
        member: {
          include: {
            user: true,
          },
        },
      },
    });

    const promotion = await prisma.promotionEvent.findFirst({
      where: {
        campaignId,
        userId: participant?.member.userId,
      },
    });

    return NextResponse.json({
      success,
      participant,
      promoted: !!promotion,
      promotionDetails: promotion,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
