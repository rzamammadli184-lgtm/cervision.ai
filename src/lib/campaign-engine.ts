import { prisma } from './prisma';
import { logSecurityEvent } from './security-logger';

export class CampaignEngine {
  /**
   * Evaluates if a member is eligible for the 2X Team Campaign and creates a snapshot.
   * Business Rule: Must be COMPANION and have score < 30.
   */
  static async snapshotMember(campaignId: string, memberId: string, currentScore: number) {
    const member = await prisma.organizationMember.findUnique({ where: { id: memberId } });
    if (!member) throw new Error("Member not found");

    const isEligible = member.status === "COMPANION" && currentScore < 30;

    await prisma.campaignParticipant.upsert({
      where: { campaignId_memberId: { campaignId, memberId } },
      create: {
        campaignId,
        memberId,
        startScore: currentScore,
        currentScore: currentScore,
        progress: 0,
        isEligible
      },
      update: {
        // Snapshot should only be created once, but if forced to re-evaluate:
        startScore: currentScore,
        isEligible
      }
    });

    return isEligible;
  }

  /**
   * Updates progress for an eligible participant.
   */
  static async updateProgress(campaignId: string, memberId: string, newScore: number) {
    const participant = await prisma.campaignParticipant.findUnique({
      where: { campaignId_memberId: { campaignId, memberId } },
      include: { campaign: true, member: true }
    });

    if (!participant) throw new Error("Participant not found");
    if (!participant.isEligible) return false;

    const progress = Math.min((newScore / participant.campaign.targetScore) * 100, 100);
    const qualifiedAt = newScore >= participant.campaign.targetScore ? new Date() : null;

    await prisma.campaignParticipant.update({
      where: { id: participant.id },
      data: { currentScore: newScore, progress, qualifiedAt }
    });

    // Evaluate promotion automatically if they hit the target
    if (qualifiedAt) {
      await this.evaluatePromotion(campaignId, memberId, newScore);
    }

    return true;
  }

  /**
   * Evaluates and executes the promotion if rules are met.
   * Business Rule: No duplicate promotions, no new users created, only rank changes.
   */
  static async evaluatePromotion(campaignId: string, memberId: string, score: number) {
    const participant = await prisma.campaignParticipant.findUnique({
      where: { campaignId_memberId: { campaignId, memberId } },
      include: { campaign: true, member: true }
    });

    if (!participant || !participant.isEligible) return false;
    if (score < participant.campaign.targetScore) return false;

    // Strict Check: Ensure not already promoted by this campaign
    const existingPromotion = await prisma.promotionEvent.findUnique({
      where: { campaignId_userId: { campaignId, userId: participant.member.userId } }
    });

    if (existingPromotion) {
      return false; // Already promoted
    }

    // Process Promotion
    await prisma.$transaction([
      prisma.organizationMember.update({
        where: { id: memberId },
        data: { status: "AMBASSADOR" }
      }),
      prisma.promotionEvent.create({
        data: {
          campaignId,
          userId: participant.member.userId,
          organizationId: participant.member.organizationId,
          previousRank: participant.member.status,
          newRank: "AMBASSADOR",
          startScore: participant.startScore,
          promotionScore: score,
          promotionSource: "2X_TEAM_CAMPAIGN"
        }
      })
    ]);

    await logSecurityEvent({
      organizationId: participant.member.organizationId,
      userId: participant.member.userId,
      action: "CAMPAIGN_PROMOTION_EXECUTED",
      resourceType: "CAMPAIGN",
      resourceId: campaignId,
      severity: "INFO",
      metadata: { newRank: "AMBASSADOR", score }
    });

    return true;
  }
}
