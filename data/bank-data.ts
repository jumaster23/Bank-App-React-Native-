import { File, Paths } from 'expo-file-system';

export type Transaction = {
  id: string;
  type: 'transfer' | 'income';
  amount: number;
  title: string;
  note?: string;
  createdAt: string;
};

export type BankData = {
  accountName: string;
  balance: number;
  transactions: Transaction[];
};

const STORAGE_FILE_NAME = 'bank-test-data.json';

const defaultBankData: BankData = {
  accountName: 'Demo User',
  balance: 12480.32,
  transactions: [
    {
      id: 'seed-1',
      type: 'income',
      amount: 2900,
      title: 'Monthly Salary',
      note: 'Acme Corp',
      createdAt: '2026-03-20T09:00:00.000Z',
    },
    {
      id: 'seed-2',
      type: 'transfer',
      amount: 10.99,
      title: 'Spotify',
      note: 'Subscription',
      createdAt: '2026-03-19T14:22:00.000Z',
    },
    {
      id: 'seed-3',
      type: 'transfer',
      amount: 7.5,
      title: 'Coffee Lab',
      note: 'Latte',
      createdAt: '2026-03-18T11:20:00.000Z',
    },
  ],
};

function buildId() {
  return `${Date.now()}-${Math.floor(Math.random() * 1000000)}`;
}

function normalizeTransaction(input: unknown): Transaction | null {
  if (!input || typeof input !== 'object') {
    return null;
  }

  const item = input as Partial<Transaction>;
  const isTypeValid = item.type === 'income' || item.type === 'transfer';

  if (
    typeof item.id !== 'string' ||
    !isTypeValid ||
    typeof item.amount !== 'number' ||
    !Number.isFinite(item.amount) ||
    typeof item.title !== 'string' ||
    typeof item.createdAt !== 'string'
  ) {
    return null;
  }

  const normalizedType: Transaction['type'] = item.type === 'income' ? 'income' : 'transfer';

  return {
    id: item.id,
    type: normalizedType,
    amount: item.amount,
    title: item.title,
    note: typeof item.note === 'string' ? item.note : undefined,
    createdAt: item.createdAt,
  };
}

function normalizeBankData(input: unknown): BankData {
  if (!input || typeof input !== 'object') {
    return defaultBankData;
  }

  const raw = input as Partial<BankData>;
  const transactions = Array.isArray(raw.transactions)
    ? raw.transactions.map(normalizeTransaction).filter((item): item is Transaction => item !== null)
    : [];

  if (
    typeof raw.accountName !== 'string' ||
    typeof raw.balance !== 'number' ||
    !Number.isFinite(raw.balance)
  ) {
    return defaultBankData;
  }

  return {
    accountName: raw.accountName,
    balance: Number(raw.balance.toFixed(2)),
    transactions,
  };
}

function getStoragePath() {
  return new File(Paths.document, STORAGE_FILE_NAME);
}

async function writeBankData(data: BankData) {
  const storageFile = getStoragePath();
  if (!storageFile.exists) {
    storageFile.create({ intermediates: true });
  }
  storageFile.write(JSON.stringify(data, null, 2));
}

export async function initializeBankData() {
  const storageFile = getStoragePath();
  if (!storageFile.exists) {
    await writeBankData(defaultBankData);
  }
}

export async function getBankData() {
  await initializeBankData();
  const storageFile = getStoragePath();
  try {
    const jsonText = await storageFile.text();
    const parsed = JSON.parse(jsonText) as unknown;
    const normalized = normalizeBankData(parsed);

    if (JSON.stringify(normalized) !== JSON.stringify(parsed)) {
      await writeBankData(normalized);
    }

    return normalized;
  } catch {
    await writeBankData(defaultBankData);
    return defaultBankData;
  }
}

export async function makeTransfer(input: { to: string; amount: number; note?: string }) {
  const to = input.to.trim();
  const amount = Number(input.amount);

  if (!to) {
    throw new Error('Recipient is required.');
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error('Amount must be greater than zero.');
  }

  const currentData = await getBankData();

  if (amount > currentData.balance) {
    throw new Error('Insufficient funds for this transfer.');
  }

  const transfer: Transaction = {
    id: buildId(),
    type: 'transfer',
    amount,
    title: to,
    note: input.note?.trim() || 'Bank transfer',
    createdAt: new Date().toISOString(),
  };

  const updatedData: BankData = {
    ...currentData,
    balance: Number((currentData.balance - amount).toFixed(2)),
    transactions: [transfer, ...currentData.transactions],
  };

  await writeBankData(updatedData);
  return updatedData;
}

export async function addFunds(amount: number) {
  const value = Number(amount);

  if (!Number.isFinite(value) || value <= 0) {
    throw new Error('Amount must be greater than zero.');
  }

  const currentData = await getBankData();
  const income: Transaction = {
    id: buildId(),
    type: 'income',
    amount: value,
    title: 'Cash In',
    note: 'Manual top-up',
    createdAt: new Date().toISOString(),
  };

  const updatedData: BankData = {
    ...currentData,
    balance: Number((currentData.balance + value).toFixed(2)),
    transactions: [income, ...currentData.transactions],
  };

  await writeBankData(updatedData);
  return updatedData;
}

export async function resetBankData() {
  await writeBankData(defaultBankData);
  return defaultBankData;
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

export function formatDateTime(value: string) {
  return new Date(value).toLocaleString('en-US', {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}
