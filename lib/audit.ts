import { Prisma } from "@prisma/client";

type Tx = Prisma.TransactionClient;

export async function writeAudit(
  tx: Tx,
  input: {
    action: string;
    entity: string;
    entityId?: string | null;
    customerId?: string | null;
    meta?: string | null;
    userId?: string | null;
  },
) {
  await tx.auditLog.create({
    data: {
      action: input.action,
      entity: input.entity,
      entityId: input.entityId ?? null,
      customerId: input.customerId ?? null,
      meta: input.meta ?? null,
      userId: input.userId ?? null,
    },
  });
}
