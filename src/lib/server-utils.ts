import { auth } from './auth';
import { prisma } from './prisma';

export class UnauthorizedError extends Error {
  constructor(message = "Unauthorized") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

export class ForbiddenError extends Error {
  constructor(message = "Forbidden") {
    super(message);
    this.name = "ForbiddenError";
  }
}

/**
 * Ensures the user is authenticated before executing the server action.
 */
export async function withAuth<T>(
  action: (userId: string, session: any) => Promise<T>
): Promise<T> {
  const session = await auth();
  
  if (!session?.user?.id) {
    throw new UnauthorizedError();
  }
  
  return action(session.user.id, session);
}

/**
 * Ensures the user belongs to the requested organization and resolves their role.
 * This is the core multi-tenant security boundary wrapper.
 */
export async function withOrganization<T>(
  organizationId: string,
  action: (context: { userId: string, organizationId: string, role: string, status: string }) => Promise<T>
): Promise<T> {
  return withAuth(async (userId) => {
    // Check membership
    const membership = await prisma.organizationMember.findUnique({
      where: {
        userId_organizationId: {
          userId,
          organizationId
        }
      }
    });

    if (!membership) {
      throw new ForbiddenError("You do not have access to this organization.");
    }

    return action({
      userId,
      organizationId,
      role: membership.role,
      status: membership.status,
    });
  });
}
