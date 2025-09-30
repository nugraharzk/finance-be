"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma = new client_1.PrismaClient();
async function main() {
    const email = 'demo@example.com';
    const password = 'password123';
    const name = 'Demo User';
    const hash = await bcrypt.hash(password, 10);
    const user = await prisma.user.upsert({
        where: { email },
        update: {},
        create: { email, name, password: hash },
    });
    let hh = await prisma.household.findFirst({
        where: { members: { some: { userId: user.id } } },
    });
    if (!hh) {
        hh = await prisma.household.create({ data: { name: `${name}'s Household` } });
        await prisma.householdMember.create({
            data: { userId: user.id, householdId: hh.id, role: 'OWNER' }
        });
    }
    const wallet = await prisma.account.upsert({
        where: { id: 'WALLET-SEED-ID' },
        update: {},
        create: {
            id: 'WALLET-SEED-ID',
            householdId: hh.id,
            name: 'Wallet',
            type: client_1.AccountType.CASH,
        }
    });
    const bca = await prisma.account.upsert({
        where: { id: 'BCA-SEED-ID' },
        update: {},
        create: {
            id: 'BCA-SEED-ID',
            householdId: hh.id,
            name: 'BCA Main',
            type: client_1.AccountType.BANK,
        }
    });
    const ewallet = await prisma.account.upsert({
        where: { id: 'EWALLET-SEED-ID' },
        update: {},
        create: {
            id: 'EWALLET-SEED-ID',
            householdId: hh.id,
            name: 'OVO/Gopay',
            type: client_1.AccountType.EWALLET,
        }
    });
    const now = new Date();
    const y = now.getUTCFullYear();
    const m = now.getUTCMonth();
    const d = (day) => new Date(Date.UTC(y, m, day, 3, 0, 0));
    const txData = [
        { accountId: bca.id, amountMinor: 2000000000n, trxDate: d(1), note: 'Gaji Bulanan' },
        { accountId: bca.id, amountMinor: -400000000n, trxDate: d(2), note: 'Sewa / Kontrakan' },
        { accountId: ewallet.id, amountMinor: -150000000n, trxDate: d(3), note: 'Belanja Groceries' },
        { accountId: wallet.id, amountMinor: -5000000n, trxDate: d(4), note: 'Kopi' },
        { accountId: ewallet.id, amountMinor: -25000000n, trxDate: d(5), note: 'Transport / Ojol' },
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
    await prisma.homePurchaseGoal.create({
        data: {
            householdId: hh.id,
            propertyBudgetMinor: 60000000000n,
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
//# sourceMappingURL=seed.js.map