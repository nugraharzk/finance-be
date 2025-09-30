
import { PrismaClient, AccountType } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // 1) Upsert demo user
  const email = 'demo@example.com';
  const password = 'password123';
  const name = 'Demo User';
  const hash = await bcrypt.hash(password, 10);

  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name, password: hash },
  });

  // 2) Create household if none exists for user
  let hh = await prisma.household.findFirst({
    where: { members: { some: { userId: user.id } } },
  });
  if (!hh) {
    hh = await prisma.household.create({ data: { name: `${name}'s Household` } });
    await prisma.householdMember.create({
      data: { userId: user.id, householdId: hh.id, role: 'OWNER' }
    });
  }

  // 3) Accounts
  const wallet = await prisma.account.upsert({
    where: { id: 'WALLET-SEED-ID' },
    update: {},
    create: {
      id: 'WALLET-SEED-ID',
      householdId: hh.id,
      name: 'Wallet',
      type: AccountType.CASH,
    }
  });
  const bca = await prisma.account.upsert({
    where: { id: 'BCA-SEED-ID' },
    update: {},
    create: {
      id: 'BCA-SEED-ID',
      householdId: hh.id,
      name: 'BCA Main',
      type: AccountType.BANK,
    }
  });
  const ewallet = await prisma.account.upsert({
    where: { id: 'EWALLET-SEED-ID' },
    update: {},
    create: {
      id: 'EWALLET-SEED-ID',
      householdId: hh.id,
      name: 'OVO/Gopay',
      type: AccountType.EWALLET,
    }
  });

  // 4) Sample transactions (current month, Asia/Jakarta assumed)
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth(); // 0-based
  const d = (day: number) => new Date(Date.UTC(y, m, day, 3, 0, 0)); // shift 3h to avoid tz issues

  const txData = [
    { accountId: bca.id, amountMinor: 2000000000n, trxDate: d(1), note: 'Gaji Bulanan' }, // +20,000,000
    { accountId: bca.id, amountMinor: -400000000n, trxDate: d(2), note: 'Sewa / Kontrakan' }, // -4,000,000
    { accountId: ewallet.id, amountMinor: -150000000n, trxDate: d(3), note: 'Belanja Groceries' }, // -1,500,000
    { accountId: wallet.id, amountMinor: -5000000n, trxDate: d(4), note: 'Kopi' }, // -50,000
    { accountId: ewallet.id, amountMinor: -25000000n, trxDate: d(5), note: 'Transport / Ojol' }, // -250,000
  ];

  for (const t of txData) {
    await prisma.transaction.create({
      data: {
        householdId: hh.id,
        accountId: t.accountId,
        amountMinor: t.amountMinor,
        trxDate: t.trxDate,
        note: t.note,
      }
    });
  }

  // 5) Sample Home Purchase Goal (600–700 juta target)
  await prisma.homePurchaseGoal.create({
    data: {
      householdId: hh.id,
      propertyBudgetMinor: 60000000000n, // 600,000,000 IDR
      dpPct: 20,
      acquisitionCostPct: 8,
      targetArea: 'Jakarta',
      targetType: 'PRIMARY',
      status: 'ACTIVE',
    }
  });

  console.log('✅ Seed completed. Login with:', { email, password });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
