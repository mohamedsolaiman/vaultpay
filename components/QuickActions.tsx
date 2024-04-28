"use client";

import Image from "next/image";
import Link from "next/link";

const quickActions = [
  {
    label: "Send Money",
    icon: "/icons/money-send.svg",
    href: "/payment-transfer",
  },
  {
    label: "Request Payment",
    icon: "/icons/payment-transfer.svg",
    href: "/payment-transfer",
  },
  {
    label: "Pay Bills",
    icon: "/icons/credit-card.svg",
    href: "/payment-transfer",
  },
  {
    label: "Add Funds",
    icon: "/icons/deposit.svg",
    href: "/my-banks",
  },
  {
    label: "View Statements",
    icon: "/icons/transaction.svg",
    href: "/transaction-history",
  },
  {
    label: "Settings",
    icon: "/icons/filter-lines.svg",
    href: "/",
  },
];

const QuickActions = () => {
  return (
    <section className="flex w-full flex-col gap-4">
      <h2 className="header-2">Quick Actions</h2>
      <div className="grid grid-cols-3 gap-3 max-md:grid-cols-2">
        {quickActions.map((action) => (
          <Link
            key={action.label}
            href={action.href}
            className="flex flex-col items-center gap-2 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-blue-200"
          >
            <div className="flex-center rounded-full bg-blue-50 p-3">
              <Image
                src={action.icon}
                width={24}
                height={24}
                alt={action.label}
              />
            </div>
            <p className="text-14 font-medium text-gray-700">
              {action.label}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default QuickActions;
