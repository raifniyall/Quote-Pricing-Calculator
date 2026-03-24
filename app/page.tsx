"use client";

import { Button, Card, CardBody, Chip, Divider, Input } from "@heroui/react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const BASE_PRODUCT_PRICE = 78;
const SHIPPING_SHARE = 0.42;
const MINIMUM_MARGIN = 16;

function formatMoney(value: number) {
  return new Intl.NumberFormat("en-MY", {
    style: "currency",
    currency: "MYR",
    maximumFractionDigits: 2,
  }).format(value);
}

function calculateFinalPrice(shippingCost: number) {
  const shippingMarkup = shippingCost * SHIPPING_SHARE;
  return BASE_PRODUCT_PRICE + shippingCost + shippingMarkup + MINIMUM_MARGIN;
}

export default function Home() {
  const [shippingCost, setShippingCost] = useState("");

  useEffect(() => {
    const savedValue = window.localStorage.getItem("shipping-cost");
    if (savedValue) {
      setShippingCost(savedValue);
    }
  }, []);

  const numericShippingCost = Number.parseFloat(shippingCost) || 0;
  const finalPrice = calculateFinalPrice(numericShippingCost);

  const handleShippingChange = (value: string) => {
    const parts = value.replace(/[^0-9.]/g, "").split(".");
    const cleanValue =
      parts.length > 1 ? `${parts[0]}.${parts.slice(1).join("").replace(/\./g, "")}` : parts[0];

    setShippingCost(cleanValue);
    window.localStorage.setItem("shipping-cost", cleanValue);
  };

  const clearValue = () => {
    setShippingCost("");
    window.localStorage.removeItem("shipping-cost");
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.92),_rgba(255,247,237,0.94)_36%,_rgba(253,186,116,0.42)_100%)] px-4 py-10 text-zinc-900 sm:px-6">
      <motion.div
        className="mx-auto flex w-full max-w-5xl flex-col gap-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <section className="flex flex-col gap-4">
          <Chip
            variant="flat"
            className="w-fit border border-amber-300/70 bg-white/70 px-3 text-amber-900"
          >
            private quote calculator
          </Chip>

          <div className="flex flex-col gap-3">
            <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-tight sm:text-6xl">
              quote pricing calculator
            </h1>
            <p className="max-w-2xl font-[family-name:var(--font-manrope)] text-base leading-7 text-zinc-600 sm:text-lg">
              enter the shipping charge and the page returns the quoted product price. the pricing
              logic stays private behind the screen.
            </p>
          </div>
        </section>

        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
          className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]"
        >
          <Card className="border border-white/60 bg-white/80 shadow-[0_24px_80px_-32px_rgba(15,23,42,0.35)] backdrop-blur">
            <CardBody className="gap-6 p-6 sm:p-8">
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold">
                  shipping charge
                </p>
                <p className="font-[family-name:var(--font-manrope)] text-sm text-zinc-500">
                  type the amount your client charges for delivery.
                </p>
              </div>

              <Input
                type="text"
                label="shipping price"
                labelPlacement="outside"
                placeholder="0.00"
                value={shippingCost}
                onValueChange={handleShippingChange}
                startContent={
                  <span className="font-[family-name:var(--font-manrope)] text-zinc-400">RM</span>
                }
                classNames={{
                  inputWrapper:
                    "h-16 rounded-2xl border border-amber-200 bg-amber-50/60 px-4 shadow-none",
                  input:
                    "font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-zinc-900",
                  label: "font-[family-name:var(--font-manrope)] text-zinc-500",
                }}
              />

              <div className="flex flex-wrap gap-3">
                <Button
                  color="warning"
                  radius="full"
                  className="font-[family-name:var(--font-space-grotesk)] font-semibold text-zinc-900"
                >
                  calculate quote
                </Button>
                <Button
                  variant="light"
                  radius="full"
                  className="font-[family-name:var(--font-manrope)] text-zinc-600"
                  onPress={clearValue}
                >
                  clear
                </Button>
              </div>
            </CardBody>
          </Card>

          <Card className="overflow-hidden border border-zinc-900/10 bg-zinc-950 text-white shadow-[0_24px_80px_-32px_rgba(15,23,42,0.55)]">
            <CardBody className="gap-6 p-6 sm:p-8">
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-manrope)] text-sm uppercase tracking-[0.24em] text-zinc-400">
                  quoted product price
                </p>
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-5xl font-bold tracking-tight sm:text-6xl">
                  {formatMoney(finalPrice)}
                </h2>
              </div>

              <Divider className="bg-white/10" />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-[family-name:var(--font-manrope)] text-sm text-zinc-400">
                    shipping entered
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold">
                    {formatMoney(numericShippingCost)}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-[family-name:var(--font-manrope)] text-sm text-zinc-400">
                    visibility
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold">
                    markup hidden
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        </motion.section>
      </motion.div>
    </main>
  );
}
