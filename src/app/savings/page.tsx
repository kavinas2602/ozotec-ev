"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

type ModalMode = "test-ride" | "quote" | null;

export default function SavingsCalculatorPage() {
  // Calculator inputs
  const [dailyKm, setDailyKm] = useState(40);
  const [ridingDays, setRidingDays] = useState(26);
  const [petrolPrice, setPetrolPrice] = useState(100); // ₹/L
  const [petrolMileage, setPetrolMileage] = useState(45); // km/L
  const [evEnergyPer100Km, setEvEnergyPer100Km] = useState(4); // kWh per 100 km (at wall)
  const [electricityTariff, setElectricityTariff] = useState(8); // ₹/kWh
  const [showAssumptions, setShowAssumptions] = useState(false);

  // Unified modal state
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    vehicle: "Help me choose",
    pinCode: "",
    preferredDate: "",
    message: "",
    fullName: "",
    phone: "",
    email: "",
    agreeContact: false,
    agreeOffers: false,
  });

  const openModal = (mode: "test-ride" | "quote") => {
    setModalMode(mode);
    setStep(1);
    setSubmitted(false);
  };

  const closeModal = () => {
    setModalMode(null);
  };

  // Calculations
  const calc = useMemo(() => {
    const monthlyKm = dailyKm * ridingDays;
    const petrolCostPerKm = petrolPrice / Math.max(petrolMileage, 1);
    const electricCostPerKm = (evEnergyPer100Km / 100) * electricityTariff;

    const monthlyPetrol = Math.round(monthlyKm * petrolCostPerKm);
    const monthlyElectric = Math.round(monthlyKm * electricCostPerKm);
    const monthlySavings = Math.max(0, monthlyPetrol - monthlyElectric);
    const yearlySavings = Math.round(
      monthlyKm * 12 * Math.max(0, petrolCostPerKm - electricCostPerKm)
    );

    const electricBarPercent =
      monthlyPetrol > 0
        ? Math.min(100, Math.max(4, (monthlyElectric / monthlyPetrol) * 100))
        : 10;

    return {
      monthlyKm,
      petrolCostPerKm,
      electricCostPerKm,
      monthlyPetrol,
      monthlyElectric,
      monthlySavings,
      yearlySavings,
      electricBarPercent,
    };
  }, [
    dailyKm,
    ridingDays,
    petrolPrice,
    petrolMileage,
    evEnergyPer100Km,
    electricityTariff,
  ]);

  const sliderPercent = ((dailyKm - 10) / (150 - 10)) * 100;

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-white dark:bg-neutral-950 text-neutral-600 dark:text-white antialiased transition-colors duration-200">
      {/* 1. Savings Calculator Section */}
      <section
        id="calculator"
        className="mx-auto w-full max-w-[1440px] scroll-mt-24 px-4 pt-12 pb-12 sm:px-6 sm:pt-16 lg:px-8"
      >
        {/* Header */}
        <div className="mb-8 sm:mb-10">
          <span className="mb-3 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
            MAKE ROOM FOR MORE
          </span>
          <h1 className="mb-4 text-[38px] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[52px] lg:text-[60px]">
            <span className="block text-neutral-950 dark:text-white">
              Your kilometres.
            </span>
            <span className="block text-[#1F4532] dark:text-[#52B788]">
              Your kind of savings.
            </span>
          </h1>
          <p className="max-w-[520px] text-[14.5px] leading-[1.6] text-neutral-600 dark:text-white sm:text-[15.5px]">
            A clear energy-cost comparison, built around the way you ride.
          </p>
        </div>

        {/* Split Calculator Card */}
        <div className="grid grid-cols-1 overflow-hidden rounded-[24px] border border-[#E6ECE1] dark:border-2 dark:border-white/30 shadow-[0_8px_30px_rgba(29,40,35,0.04)] lg:grid-cols-12">
          {/* Left Panel: Inputs */}
          <div className="flex flex-col justify-between bg-[#F7F9F4] dark:bg-black p-6 sm:p-9 lg:col-span-6 lg:p-11">
            <div>
              <span className="mb-2.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
                MAKE THE SWITCH
              </span>
              <h2 className="mb-2 text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-neutral-950 dark:text-white sm:text-[28px]">
                Your commute. Your savings.
              </h2>
              <p className="mb-8 max-w-[340px] text-[14px] leading-[1.55] text-neutral-600 dark:text-white">
                See what your everyday riding could cost on electricity.
              </p>

              {/* Daily Distance Slider */}
              <div className="mb-7">
                <div className="mb-4 flex items-end justify-between gap-4">
                  <label
                    htmlFor="daily-km-slider"
                    className="text-[13.5px] font-semibold text-neutral-950 dark:text-white sm:text-[14px]"
                  >
                    How far do you ride each day?
                  </label>
                  <div className="shrink-0 whitespace-nowrap">
                    <span className="text-[30px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-neutral-950 dark:text-white sm:text-[34px]">
                      {dailyKm}
                    </span>
                    <span className="ml-1 text-[13px] text-neutral-600 dark:text-white/80">
                      km
                    </span>
                  </div>
                </div>

                {/* Theme-Aware Range Slider */}
                <div className="relative flex h-5 items-center">
                  <div className="pointer-events-none h-1.5 w-full overflow-hidden rounded-full bg-[#DDE5D8] dark:bg-white/20">
                    <div
                      className="h-full rounded-full bg-[#1F4532] dark:bg-[#52B788]"
                      style={{ width: `${sliderPercent}%` }}
                    />
                  </div>
                  <input
                    id="daily-km-slider"
                    type="range"
                    min={10}
                    max={150}
                    step={1}
                    value={dailyKm}
                    onChange={(e) => setDailyKm(Number(e.target.value))}
                    aria-label="How far do you ride each day in kilometres"
                    className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent outline-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-white dark:[&::-webkit-slider-thumb]:border-black [&::-webkit-slider-thumb]:bg-[#1F4532] dark:[&::-webkit-slider-thumb]:bg-[#52B788] [&::-webkit-slider-thumb]:shadow-[0_0_0_1px_#1F4532,0_2px_6px_rgba(27,67,50,0.28)] dark:[&::-webkit-slider-thumb]:shadow-[0_0_0_1px_#52B788] [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[3px] [&::-moz-range-thumb]:border-white dark:[&::-moz-range-thumb]:border-black [&::-moz-range-thumb]:bg-[#1F4532] dark:[&::-moz-range-thumb]:bg-[#52B788]"
                  />
                </div>

                <div className="mt-2.5 flex justify-between text-[11.5px] text-neutral-500 dark:text-white/75">
                  <span>10 km</span>
                  <span>80 km</span>
                  <span>150 km</span>
                </div>

                <p className="mt-4 text-[12.5px] text-neutral-600 dark:text-white">
                  {calc.monthlyKm.toLocaleString("en-IN")} km a month, riding{" "}
                  {ridingDays} days.
                </p>
              </div>

              {/* Collapsible Assumptions Accordion */}
              <div className="border-t border-b border-[#E2E8DC] dark:border-white/25 py-3.5">
                <button
                  type="button"
                  onClick={() => setShowAssumptions((prev) => !prev)}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 text-left text-[13.5px] font-semibold text-neutral-950 dark:text-white"
                  aria-expanded={showAssumptions}
                >
                  <span className="flex items-center gap-2.5">
                    <svg
                      className="h-4 w-4 text-[#1F4532] dark:text-[#52B788]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.9}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                      />
                    </svg>
                    Adjust your assumptions
                  </span>
                  <svg
                    className={`h-4 w-4 text-neutral-500 dark:text-white transition-transform duration-200 ${
                      showAssumptions ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {showAssumptions && (
                  <div className="mt-4 grid grid-cols-1 gap-3.5 pt-2 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1 block text-[11.5px] font-medium text-neutral-600 dark:text-white/85">
                        Riding days / month
                      </span>
                      <input
                        type="number"
                        min={1}
                        max={31}
                        value={ridingDays}
                        onChange={(e) =>
                          setRidingDays(
                            Math.min(31, Math.max(1, Number(e.target.value) || 1))
                          )
                        }
                        className="w-full rounded-xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-3 py-2 text-[13.5px] text-neutral-950 dark:text-white outline-none focus:border-[#1F4532] dark:focus:border-[#52B788]"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-[11.5px] font-medium text-neutral-600 dark:text-white/85">
                        Petrol price (₹ / L)
                      </span>
                      <input
                        type="number"
                        min={1}
                        value={petrolPrice}
                        onChange={(e) =>
                          setPetrolPrice(Math.max(1, Number(e.target.value) || 1))
                        }
                        className="w-full rounded-xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-3 py-2 text-[13.5px] text-neutral-950 dark:text-white outline-none focus:border-[#1F4532] dark:focus:border-[#52B788]"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-[11.5px] font-medium text-neutral-600 dark:text-white/85">
                        Petrol mileage (km / L)
                      </span>
                      <input
                        type="number"
                        min={1}
                        value={petrolMileage}
                        onChange={(e) =>
                          setPetrolMileage(
                            Math.max(1, Number(e.target.value) || 1)
                          )
                        }
                        className="w-full rounded-xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-3 py-2 text-[13.5px] text-neutral-950 dark:text-white outline-none focus:border-[#1F4532] dark:focus:border-[#52B788]"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-[11.5px] font-medium text-neutral-600 dark:text-white/85">
                        Electricity tariff (₹ / kWh)
                      </span>
                      <input
                        type="number"
                        min={1}
                        value={electricityTariff}
                        onChange={(e) =>
                          setElectricityTariff(
                            Math.max(1, Number(e.target.value) || 1)
                          )
                        }
                        className="w-full rounded-xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-3 py-2 text-[13.5px] text-neutral-950 dark:text-white outline-none focus:border-[#1F4532] dark:focus:border-[#52B788]"
                      />
                    </label>

                    <label className="block sm:col-span-2">
                      <span className="mb-1 block text-[11.5px] font-medium text-neutral-600 dark:text-white/85">
                        EV wall energy use (kWh / 100 km)
                      </span>
                      <input
                        type="number"
                        min={1}
                        step={0.5}
                        value={evEnergyPer100Km}
                        onChange={(e) =>
                          setEvEnergyPer100Km(
                            Math.max(0.5, Number(e.target.value) || 1)
                          )
                        }
                        className="w-full rounded-xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-3 py-2 text-[13.5px] text-neutral-950 dark:text-white outline-none focus:border-[#1F4532] dark:focus:border-[#52B788]"
                      />
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* Footnote */}
            <div className="mt-6 space-y-2 text-[11.5px] leading-[1.55] text-neutral-500 dark:text-white/80">
              <p className="flex items-start gap-2">
                <svg
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1F4532] dark:text-[#52B788]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <circle cx="12" cy="12" r="9" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8h.01M11 12h1v4h1"
                  />
                </svg>
                <span>
                  Illustrative energy costs, not a vehicle range claim. All
                  assumptions are editable. Maintenance, purchase price,
                  finance, insurance and incentives are excluded.
                </span>
              </p>
              <p className="text-[11px] text-neutral-500 dark:text-white/70">
                Petrol: distance ÷ mileage × fuel price. Electric: distance ×
                wall energy per 100 km ÷ 100 × tariff.
              </p>
            </div>
          </div>

          {/* Right Panel: Dark Forest Results */}
          <div className="flex flex-col justify-between bg-[#153928] p-6 text-white sm:p-9 lg:col-span-6 lg:p-11">
            <div>
              {/* Badge */}
              <div className="mb-7 flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#4E7657] bg-[#1F4A35] text-[#B8D99B]">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.9}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"
                    />
                  </svg>
                </span>
                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C7D7C5]">
                  EVERYDAY ELECTRIC
                </span>
              </div>

              {/* Main Savings Stat */}
              <p className="mb-2 text-[13px] text-[#B9CCB8]">
                Estimated energy savings per year
              </p>
              <div className="mb-2 flex flex-wrap items-baseline gap-1.5">
                <span className="text-[44px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-white sm:text-[56px]">
                  ₹{calc.yearlySavings.toLocaleString("en-IN")}
                </span>
                <span className="text-[13.5px] text-[#B9CCB8]">/ year</span>
              </div>
              <p className="mb-9 text-[13px] font-medium text-[#B8D99B]">
                ₹{calc.monthlySavings.toLocaleString("en-IN")} more in your
                pocket each month.
              </p>

              {/* Horizontal Comparison Bars */}
              <div className="space-y-5">
                <div>
                  <div className="mb-2 flex items-center justify-between gap-3 text-[13px]">
                    <span className="flex items-center gap-2 text-[#D8E4D7]">
                      <svg
                        className="h-3.5 w-3.5 text-[#9CB39E]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.8}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 20h11M5 20V5a2 2 0 012-2h5a2 2 0 012 2v15M14 9h2a2 2 0 012 2v4a1.5 1.5 0 003 0V8l-3-3"
                        />
                      </svg>
                      Petrol vehicle
                    </span>
                    <span className="font-semibold tabular-nums text-white">
                      ₹{calc.monthlyPetrol.toLocaleString("en-IN")}
                      <span className="ml-0.5 text-[11px] font-normal text-[#A9BCA9]">
                        /mo
                      </span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                    <div className="h-full w-full rounded-full bg-[#B9C5BC]" />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between gap-3 text-[13px]">
                    <span className="flex items-center gap-2 text-[#D8E4D7]">
                      <svg
                        className="h-3.5 w-3.5 text-[#B8D99B]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.8}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"
                        />
                      </svg>
                      Electric vehicle
                    </span>
                    <span className="font-semibold tabular-nums text-white">
                      ₹{calc.monthlyElectric.toLocaleString("en-IN")}
                      <span className="ml-0.5 text-[11px] font-normal text-[#A9BCA9]">
                        /mo
                      </span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-[#B8D99B] transition-all duration-300"
                      style={{ width: `${calc.electricBarPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Energy Cost / km Grid */}
            <div className="mt-9 border-t border-white/12 pt-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <span className="mb-1 block text-[11.5px] text-[#A9BCA9]">
                    Petrol energy cost
                  </span>
                  <div className="text-[22px] font-semibold tracking-[-0.02em] tabular-nums text-white sm:text-[26px]">
                    ₹{calc.petrolCostPerKm.toFixed(2)}
                    <span className="ml-0.5 text-[12px] font-normal text-[#A9BCA9]">
                      /km
                    </span>
                  </div>
                </div>
                <div className="border-l border-white/12 pl-5 sm:pl-6">
                  <span className="mb-1 block text-[11.5px] text-[#A9BCA9]">
                    Electric energy cost
                  </span>
                  <div className="text-[22px] font-semibold tracking-[-0.02em] tabular-nums text-white sm:text-[26px]">
                    ₹{calc.electricCostPerKm.toFixed(2)}
                    <span className="ml-0.5 text-[12px] font-normal text-[#A9BCA9]">
                      /km
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-5 max-w-[360px] text-[11px] leading-[1.55] text-[#9CB39E]">
                Based on your inputs. Actual costs depend on your tariff,
                vehicle, load and riding conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Transparent Inputs Callout Card */}
      <section className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="rounded-[20px] border border-[#EDF1E8] dark:border-2 dark:border-white/30 bg-[#F7F9F4] dark:bg-black p-6 sm:p-9 lg:p-11">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-transparent dark:border-white/25 bg-[#E9EFE3] dark:bg-neutral-950 text-[#1F4532] dark:text-[#52B788]">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                />
              </svg>
            </span>

            <div className="max-w-[780px]">
              <h2 className="mb-3 text-[19px] font-semibold tracking-[-0.015em] text-neutral-950 dark:text-white sm:text-[21px]">
                Transparent inputs. Useful estimates.
              </h2>
              <p className="mb-4 text-[14px] leading-[1.68] text-neutral-600 dark:text-white">
                Change the distance, riding days, petrol price, vehicle mileage
                and electricity tariff to reflect your situation. EV energy use
                is measured at the wall, including charging losses. This
                compares energy costs only; purchase price, maintenance,
                finance, insurance and incentives are separate.
              </p>
              <p className="mb-7 text-[14px] leading-[1.68] text-neutral-600 dark:text-white">
                Use this as a starting point. A real test ride and a written,
                city-specific quote help you make the final decision.
              </p>
              <button
                type="button"
                onClick={() => openModal("quote")}
                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#D4DDD0] dark:border-2 dark:border-white/30 bg-white dark:bg-neutral-950 px-6 py-3 text-[13px] font-semibold text-neutral-950 dark:text-white transition hover:border-[#1F4532] hover:text-[#1F4532] dark:hover:border-[#52B788] dark:hover:text-[#52B788]"
              >
                Ask for a price &amp; finance quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dark Forest Green Test Ride CTA Banner */}
      <section className="mx-auto w-full max-w-[1440px] px-4 pt-6 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="relative overflow-hidden rounded-[24px] border border-transparent dark:border-2 dark:border-white/30 bg-[#21432D] px-6 py-10 sm:px-12 sm:py-14 lg:px-14">
          {/* Decorative Rings & Bolt */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-12 h-[380px] w-[380px] -translate-y-1/2 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-24 h-[270px] w-[270px] -translate-y-1/2 rounded-full border border-white/10"
          />
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-10 h-48 w-48 -translate-y-1/2 text-white/[0.06]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="mb-3 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#9AB59E]">
                LESS WONDERING. MORE WANDERING.
              </span>
              <h2 className="mb-4 text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-white sm:text-[42px]">
                Your next chapter
                <br />
                starts with a test ride.
              </h2>
              <p className="mb-8 text-[14.5px] text-[#C6D5C8]">
                Meet your Ozotec. Take it for a spin. Make it your own.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openModal("test-ride")}
                  className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#F5F7F2] px-7 py-3.5 text-[13px] font-semibold text-[#1D2823] transition hover:-translate-y-0.5 hover:bg-white"
                >
                  Book a test ride
                </button>

                <Link
                  href="/findozo"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-transparent px-6 py-3.5 text-[13px] font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10"
                >
                  <svg
                    className="h-4.5 w-4.5 text-[#9AB59E]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.9}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  Find Ozotec
                </Link>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <img
                src="/images/ozotec-flio-pro-white.png"
                alt="Ozotec Flio Pro electric scooter in white"
                className="relative z-10 h-auto max-h-[260px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.3)] sm:max-h-[300px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Centered 3-Step Modal (Test Ride / Quote) */}
      {modalMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[3px] sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="savings-modal-title"
          onClick={closeModal}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-[490px] flex-col overflow-y-auto rounded-[28px] border border-transparent dark:border-2 dark:border-white/30 bg-white dark:bg-black shadow-[0_24px_60px_rgba(29,40,35,0.22)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute top-6 right-6 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-transparent dark:border-white/25 bg-[#F4F6F1] dark:bg-neutral-950 text-neutral-950 dark:text-white transition hover:bg-[#E7ECE2] dark:hover:bg-white/10"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="flex flex-1 flex-col px-7 pt-8 pb-8 sm:px-9">
              <span className="mb-2 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
                EXPLORE THE EXPERIENCE
              </span>
              <h2
                id="savings-modal-title"
                className="mb-1.5 pr-10 text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-neutral-950 dark:text-white sm:text-[28px]"
              >
                {modalMode === "quote"
                  ? "Get a price & finance quote"
                  : "Book a test ride"}
              </h2>
              <p className="mb-5 text-[14px] text-neutral-600 dark:text-white">
                Tell us a little about your plans. We&apos;ll help you find your
                fit.
              </p>

              {/* Test Mode Banner */}
              <div className="mb-7 flex items-start gap-3 rounded-2xl border border-[#E4EADF] dark:border-white/25 bg-[#F3F7EC] dark:bg-neutral-950 px-4 py-3.5 text-[13.5px] leading-[1.5] text-neutral-700 dark:text-white">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4532] dark:text-[#52B788]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 3h6" />
                  <path d="M10 3v6l-5 8a2 2 0 001.7 3h10.6a2 2 0 001.7-3l-5-8V3" />
                </svg>
                <span>
                  Test mode. This form won&apos;t send your details or create a
                  real booking.
                </span>
              </div>

              {/* 3-Step Indicator */}
              <div className="mb-7 flex items-center justify-between gap-2">
                {[
                  { id: 1 as const, label: "Your plans" },
                  { id: 2 as const, label: "Your details" },
                  { id: 3 as const, label: "Review" },
                ].map((s) => {
                  const isActive = step === s.id;
                  const isDone = step > s.id;
                  return (
                    <div key={s.id} className="flex items-center gap-2">
                      <span
                        className={`grid h-6 w-6 place-items-center rounded-full text-[12px] font-semibold transition ${
                          isActive || isDone
                            ? "bg-[#1F4532] dark:bg-[#52B788] text-white dark:text-black"
                            : "border border-[#D5DDD1] dark:border-white/30 bg-[#F4F6F1] dark:bg-neutral-950 text-neutral-600 dark:text-white"
                        }`}
                      >
                        {s.id}
                      </span>
                      <span
                        className={`text-[13px] font-medium ${
                          isActive
                            ? "text-[#1F4532] dark:text-[#52B788]"
                            : "text-neutral-500 dark:text-white/75"
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {submitted ? (
                <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                  <div className="mb-4 grid h-14 w-14 place-items-center rounded-full border border-transparent dark:border-[#52B788]/40 bg-[#EDF2EA] dark:bg-neutral-950 text-[#1F4532] dark:text-[#52B788]">
                    <svg
                      className="h-7 w-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="mb-2 text-[22px] font-semibold text-neutral-950 dark:text-white">
                    Preview complete
                  </h3>
                  <p className="mb-8 max-w-[320px] text-[14px] leading-[1.6] text-neutral-600 dark:text-white">
                    No personal details were saved or sent because this form is
                    in test mode.
                  </p>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="w-full cursor-pointer rounded-full bg-[#1F4532] dark:bg-[#52B788] px-6 py-3.5 text-[14px] font-semibold text-white dark:text-black transition hover:bg-[#173627] dark:hover:bg-[#40916C]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (step < 3) {
                      setStep((prev) => (prev + 1) as 1 | 2 | 3);
                    } else {
                      setSubmitted(true);
                    }
                  }}
                  className="flex flex-1 flex-col"
                >
                  {step === 1 && (
                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="calc-modal-vehicle"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          Which Ozotec feels like you?
                        </label>
                        <div className="relative">
                          <select
                            id="calc-modal-vehicle"
                            value={form.vehicle}
                            onChange={(e) =>
                              setForm({ ...form, vehicle: e.target.value })
                            }
                            className="w-full appearance-none rounded-2xl border border-[#4B634E] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 pr-10 text-[15px] text-neutral-950 dark:text-white outline-none ring-1 ring-[#4B634E]/20 dark:ring-0 transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                          >
                            <option value="Help me choose">
                              Help me choose
                            </option>
                            <option value="Flio">Flio</option>
                            <option value="Flio Pro">Flio Pro</option>
                            <option value="Bheem">Bheem</option>
                            <option value="Bheem Lite">Bheem Lite</option>
                          </select>
                          <svg
                            className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-neutral-500 dark:text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="calc-modal-pin"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          Your PIN code *
                        </label>
                        <input
                          id="calc-modal-pin"
                          type="text"
                          required
                          inputMode="numeric"
                          pattern="[0-9]{6}"
                          maxLength={6}
                          value={form.pinCode}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              pinCode: e.target.value.replace(/\D/g, ""),
                            })
                          }
                          placeholder="e.g. 641659"
                          className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                        />
                        <p className="mt-2 text-[12.5px] text-neutral-600 dark:text-white/80">
                          Helps us connect you with the right team.
                        </p>
                      </div>

                      {modalMode === "quote" && (
                        <div>
                          <label
                            htmlFor="calc-modal-message"
                            className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                          >
                            How can we help?{" "}
                            <span className="font-normal text-neutral-500 dark:text-white/70">
                              optional
                            </span>
                          </label>
                          <textarea
                            id="calc-modal-message"
                            rows={4}
                            value={form.message}
                            onChange={(e) =>
                              setForm({ ...form, message: e.target.value })
                            }
                            placeholder="Tell us what you need help with."
                            className="w-full resize-y rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                          />
                        </div>
                      )}

                      {modalMode === "test-ride" && (
                        <div>
                          <label
                            htmlFor="calc-modal-date"
                            className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                          >
                            Preferred date{" "}
                            <span className="font-normal text-neutral-500 dark:text-white/70">
                              optional
                            </span>
                          </label>
                          <input
                            id="calc-modal-date"
                            type="date"
                            value={form.preferredDate}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                preferredDate: e.target.value,
                              })
                            }
                            className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788] dark:[color-scheme:dark]"
                          />
                          <p className="mt-2 text-[12.5px] text-neutral-600 dark:text-white/80">
                            Your preferred date is a request, subject to
                            availability.
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="calc-modal-name"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          Full name *
                        </label>
                        <input
                          id="calc-modal-name"
                          type="text"
                          required
                          value={form.fullName}
                          onChange={(e) =>
                            setForm({ ...form, fullName: e.target.value })
                          }
                          placeholder="Enter your name"
                          className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="calc-modal-phone"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          Phone number *
                        </label>
                        <input
                          id="calc-modal-phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                          }
                          placeholder="+91 98765 43210"
                          className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="calc-modal-email"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          Email address{" "}
                          <span className="font-normal text-neutral-500 dark:text-white/70">
                            optional
                          </span>
                        </label>
                        <input
                          id="calc-modal-email"
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          placeholder="you@example.com"
                          className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                        />
                      </div>

                      <div className="space-y-3 pt-2">
                        <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-[1.45] text-neutral-600 dark:text-white">
                          <input
                            type="checkbox"
                            required
                            checked={form.agreeContact}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                agreeContact: e.target.checked,
                              })
                            }
                            className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#BFC9BA] dark:border-white/30 accent-[#1F4532] dark:accent-[#52B788]"
                          />
                          <span>
                            I agree to be contacted about this request and have
                            read the{" "}
                            <Link
                              href="/privacy-policy"
                              className="text-[#1F4532] dark:text-[#52B788] underline underline-offset-2 hover:opacity-80"
                            >
                              privacy notice
                            </Link>
                            . No contact will be made in test mode.
                          </span>
                        </label>

                        <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-[1.45] text-neutral-600 dark:text-white">
                          <input
                            type="checkbox"
                            checked={form.agreeOffers}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                agreeOffers: e.target.checked,
                              })
                            }
                            className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#BFC9BA] dark:border-white/30 accent-[#1F4532] dark:accent-[#52B788]"
                          />
                          <span>
                            Keep me informed about Ozotec news and offers.{" "}
                            <span className="text-neutral-500 dark:text-white/70">
                              optional
                            </span>
                          </span>
                        </label>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-4 rounded-2xl border border-[#E4E9E0] dark:border-white/25 bg-[#F8FAF7] dark:bg-neutral-950 p-5 text-[14px]">
                      <div className="flex justify-between gap-4 border-b border-[#E4E9E0] dark:border-white/20 pb-3">
                        <span className="text-neutral-600 dark:text-white/75">
                          Request
                        </span>
                        <span className="font-medium text-neutral-950 dark:text-white">
                          {modalMode === "quote"
                            ? "Price & finance quote"
                            : "Test ride"}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#E4E9E0] dark:border-white/20 pb-3">
                        <span className="text-neutral-600 dark:text-white/75">
                          Vehicle
                        </span>
                        <span className="font-medium text-neutral-950 dark:text-white">
                          {form.vehicle}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#E4E9E0] dark:border-white/20 pb-3">
                        <span className="text-neutral-600 dark:text-white/75">
                          PIN code
                        </span>
                        <span className="font-medium text-neutral-950 dark:text-white">
                          {form.pinCode || "—"}
                        </span>
                      </div>
                      {modalMode === "test-ride" && form.preferredDate && (
                        <div className="flex justify-between gap-4 border-b border-[#E4E9E0] dark:border-white/20 pb-3">
                          <span className="text-neutral-600 dark:text-white/75">
                            Preferred date
                          </span>
                          <span className="font-medium text-neutral-950 dark:text-white">
                            {form.preferredDate}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between gap-4 border-b border-[#E4E9E0] dark:border-white/20 pb-3">
                        <span className="text-neutral-600 dark:text-white/75">
                          Name
                        </span>
                        <span className="font-medium text-neutral-950 dark:text-white">
                          {form.fullName || "—"}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-neutral-600 dark:text-white/75">
                          Phone
                        </span>
                        <span className="font-medium text-neutral-950 dark:text-white">
                          {form.phone || "—"}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="mt-auto pt-8">
                    <div className="flex items-center gap-3">
                      {step > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setStep((prev) => (prev - 1) as 1 | 2 | 3)
                          }
                          className="cursor-pointer rounded-full border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-6 py-3.5 text-[14px] font-semibold text-neutral-950 dark:text-white transition hover:border-[#1F4532] dark:hover:border-[#52B788]"
                        >
                          Back
                        </button>
                      )}
                      <button
                        type="submit"
                        className="w-full cursor-pointer rounded-full bg-[#1F4532] dark:bg-[#52B788] px-6 py-3.5 text-[14.5px] font-semibold text-white dark:text-black transition hover:bg-[#173627] dark:hover:bg-[#40916C]"
                      >
                        {step === 3 ? "Submit preview" : "Continue"}
                      </button>
                    </div>
                    <p className="mt-4 text-center text-[12px] text-neutral-600 dark:text-white/80">
                      Preview only · No personal details are saved
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}