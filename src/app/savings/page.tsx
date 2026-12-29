"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Calculator,
  ChevronDown,
  FlaskConical,
  MapPin,
  X,
  Zap,
} from "lucide-react";
import ConsentCheckboxes from "@/components/shell/ConsentCheckboxes";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SplitText from "@/components/reactbits/SplitText";

type ModalMode = "test-ride" | "quote" | null;

export default function SavingsCalculatorPage() {
  const [dailyKm, setDailyKm] = useState(40);
  const [ridingDays, setRidingDays] = useState(26);
  const [petrolPrice, setPetrolPrice] = useState(100);
  const [petrolMileage, setPetrolMileage] = useState(45);
  const [evEnergyPer100Km, setEvEnergyPer100Km] = useState(4);
  const [electricityTariff, setElectricityTariff] = useState(8);
  const [showAssumptions, setShowAssumptions] = useState(false);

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
    <main className="min-h-screen w-full overflow-x-clip bg-[#F3F4F6] text-black antialiased">
      {/* 1. HERO & CALCULATOR */}
      <section
        id="calculator"
        className="mx-auto w-full max-w-[1440px] scroll-mt-24 px-4 pt-14 pb-12 sm:px-6 sm:pt-20 lg:px-8"
      >
        <AnimatedContent distance={30} direction="vertical" duration={0.65}>
          <div className="mb-10 sm:mb-12">
            <h1 className="text-[48px] font-medium leading-[1.05] tracking-[-0.03em] text-black sm:text-[72px]">
              <SplitText
                text="Your kilometres."
                className="block text-black"
                delay={30}
                duration={0.6}
                ease="power3.out"
                threshold={0.1}
                textAlign="left"
              />
              <SplitText
                text="Your savings."
                className="block text-neutral-500"
                delay={40}
                duration={0.6}
                ease="power3.out"
                threshold={0.1}
                textAlign="left"
              />
            </h1>
          </div>
        </AnimatedContent>

        {/* Split Calculator Card */}
        <div className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-white shadow-[0_14px_40px_-22px_rgba(0,0,0,0.12)] lg:grid-cols-12">
          {/* Left Panel: Inputs */}
          <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-6 lg:p-11">
            <div>
              <h2 className="text-[26px] font-medium tracking-[-0.02em] text-black sm:text-[32px]">
                Daily commute
              </h2>

              <div className="mt-8">
                <div className="mb-4 flex items-end justify-between gap-4">
                  <label
                    htmlFor="daily-km-slider"
                    className="text-sm font-medium text-neutral-600"
                  >
                    Distance per day
                  </label>
                  <div className="shrink-0 whitespace-nowrap">
                    <span className="text-[36px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-black sm:text-[42px]">
                      {dailyKm}
                    </span>
                    <span className="ml-1.5 text-sm text-neutral-500">km</span>
                  </div>
                </div>

                <div className="relative flex h-5 items-center">
                  <div className="pointer-events-none h-1.5 w-full overflow-hidden rounded-full bg-[#F3F4F6]">
                    <div
                      className="h-full rounded-full bg-black"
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
                    aria-label="Distance per day in kilometres"
                    className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent outline-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-black [&::-webkit-slider-thumb]:shadow-[0_0_0_1px_#000,0_2px_6px_rgba(0,0,0,0.25)] [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[3px] [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-black"
                  />
                </div>

                <div className="mt-2.5 flex justify-between text-xs text-neutral-400">
                  <span>10 km</span>
                  <span>80 km</span>
                  <span>150 km</span>
                </div>

                <p className="mt-4 text-sm text-neutral-500">
                  {calc.monthlyKm.toLocaleString("en-IN")} km / month ·{" "}
                  {ridingDays} days
                </p>
              </div>

              {/* Assumptions */}
              <div className="mt-8 border-t border-black/10 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAssumptions((prev) => !prev)}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 text-left text-sm font-medium text-black"
                  aria-expanded={showAssumptions}
                >
                  <span className="flex items-center gap-2">
                    <Calculator className="h-4 w-4 text-neutral-600" />
                    Assumptions
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-neutral-500 transition-transform duration-200 ${
                      showAssumptions ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showAssumptions && (
                  <div className="mt-4 grid grid-cols-1 gap-3.5 pt-1 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs text-neutral-500">
                        Days / month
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
                        className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-2.5 text-sm text-black outline-none focus:bg-neutral-200/80"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1.5 block text-xs text-neutral-500">
                        Petrol (₹ / L)
                      </span>
                      <input
                        type="number"
                        min={1}
                        value={petrolPrice}
                        onChange={(e) =>
                          setPetrolPrice(Math.max(1, Number(e.target.value) || 1))
                        }
                        className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-2.5 text-sm text-black outline-none focus:bg-neutral-200/80"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1.5 block text-xs text-neutral-500">
                        Mileage (km / L)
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
                        className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-2.5 text-sm text-black outline-none focus:bg-neutral-200/80"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1.5 block text-xs text-neutral-500">
                        Tariff (₹ / kWh)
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
                        className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-2.5 text-sm text-black outline-none focus:bg-neutral-200/80"
                      />
                    </label>

                    <label className="block sm:col-span-2">
                      <span className="mb-1.5 block text-xs text-neutral-500">
                        EV wall use (kWh / 100 km)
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
                        className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-2.5 text-sm text-black outline-none focus:bg-neutral-200/80"
                      />
                    </label>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openModal("quote")}
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-black px-6 py-3.5 text-sm font-medium text-white transition hover:bg-neutral-800"
              >
                Get a quote
              </button>
              <button
                type="button"
                onClick={() => openModal("test-ride")}
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#F3F4F6] px-6 py-3.5 text-sm font-medium text-black transition hover:bg-neutral-200/80"
              >
                Book test ride
              </button>
            </div>
          </div>

          {/* Right Panel: Monochromatic Dark Results */}
          <div className="flex flex-col justify-between bg-neutral-950 p-6 text-white sm:p-9 lg:col-span-6 lg:p-11">
            <div>
              <div className="mb-8 flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-white">
                  <Zap className="h-4 w-4" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                  Estimated savings
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-[48px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-white sm:text-[60px]">
                  ₹{calc.yearlySavings.toLocaleString("en-IN")}
                </span>
                <span className="text-sm text-white/60">/ year</span>
              </div>
              <p className="mt-2.5 text-sm text-white/70">
                ₹{calc.monthlySavings.toLocaleString("en-IN")} / month
              </p>

              <div className="mt-9 space-y-5">
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-white/70">Petrol</span>
                    <span className="font-semibold tabular-nums text-white">
                      ₹{calc.monthlyPetrol.toLocaleString("en-IN")}
                      <span className="ml-0.5 text-xs font-normal text-white/50">
                        /mo
                      </span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                    <div className="h-full w-full rounded-full bg-white/40" />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-white/70">Electric</span>
                    <span className="font-semibold tabular-nums text-white">
                      ₹{calc.monthlyElectric.toLocaleString("en-IN")}
                      <span className="ml-0.5 text-xs font-normal text-white/50">
                        /mo
                      </span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-white transition-all duration-300"
                      style={{ width: `${calc.electricBarPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-white/15 pt-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <span className="block text-xs text-white/55">Petrol</span>
                  <div className="mt-1 text-2xl font-semibold tracking-[-0.02em] tabular-nums text-white sm:text-[28px]">
                    ₹{calc.petrolCostPerKm.toFixed(2)}
                    <span className="ml-1 text-xs font-normal text-white/55">
                      /km
                    </span>
                  </div>
                </div>
                <div className="border-l border-white/15 pl-6">
                  <span className="block text-xs text-white/55">Electric</span>
                  <div className="mt-1 text-2xl font-semibold tracking-[-0.02em] tabular-nums text-white sm:text-[28px]">
                    ₹{calc.electricCostPerKm.toFixed(2)}
                    <span className="ml-1 text-xs font-normal text-white/55">
                      /km
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NEXT STEPS */}
      <section className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[28px] bg-white p-7 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-3xl font-medium tracking-[-0.025em] text-black sm:text-[40px]">
                Take it for a ride.
              </h2>
              <p className="mt-2 text-base text-neutral-600">
                Compare models, check pricing, or visit a nearby dealer.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openModal("test-ride")}
                className="cursor-pointer rounded-full bg-black px-6 py-3.5 text-sm font-medium text-white transition hover:bg-neutral-800"
              >
                Book test ride
              </button>
              <Link
                href="/pricing"
                className="rounded-full bg-[#F3F4F6] px-6 py-3.5 text-sm font-medium text-black transition hover:bg-neutral-200/80"
              >
                View pricing
              </Link>
              <Link
                href="/findozo"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F4F6] px-6 py-3.5 text-sm font-medium text-black transition hover:bg-neutral-200/80"
              >
                <MapPin className="h-4 w-4" />
                <span>Find Ozotec</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Modal */}
      {modalMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[3px] sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="savings-modal-title"
          onClick={closeModal}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-[490px] flex-col overflow-y-auto rounded-[28px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.24)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute top-6 right-6 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-[#F3F4F6] text-black transition hover:bg-neutral-200"
            >
              <X className="h-5 w-5 stroke-[1.8]" />
            </button>

            <div className="flex flex-1 flex-col px-7 pt-8 pb-8 sm:px-9">
              <h2
                id="savings-modal-title"
                className="mb-1.5 pr-10 text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-black sm:text-[28px]"
              >
                {modalMode === "quote" ? "Get a quote" : "Book a test ride"}
              </h2>
              <p className="mb-5 text-sm text-neutral-600">
                Energy estimate: ₹{calc.yearlySavings.toLocaleString("en-IN")} /
                year
              </p>

              <div className="mb-6 flex items-start gap-3 rounded-2xl bg-[#F3F4F6] px-4 py-3 text-[13px] text-neutral-700">
                <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-black" />
                <span>Test mode. No booking is created.</span>
              </div>

              <div className="mb-6 flex items-center justify-between gap-2">
                {[
                  { id: 1 as const, label: "Plans" },
                  { id: 2 as const, label: "Details" },
                  { id: 3 as const, label: "Review" },
                ].map((s) => {
                  const isActive = step === s.id;
                  const isDone = step > s.id;
                  return (
                    <div key={s.id} className="flex items-center gap-2">
                      <span
                        className={`grid h-6 w-6 place-items-center rounded-full text-xs font-semibold ${
                          isActive || isDone
                            ? "bg-black text-white"
                            : "bg-[#F3F4F6] text-neutral-600"
                        }`}
                      >
                        {s.id}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          isActive ? "text-black" : "text-neutral-500"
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
                  <h3 className="mb-2 text-xl font-semibold text-black">
                    Preview complete
                  </h3>
                  <p className="mb-6 max-w-[300px] text-sm text-neutral-600">
                    No details were saved in test mode.
                  </p>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="w-full cursor-pointer rounded-full bg-black px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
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
                          className="mb-2 block text-sm font-medium text-black"
                        >
                          Model
                        </label>
                        <div className="relative">
                          <select
                            id="calc-modal-vehicle"
                            value={form.vehicle}
                            onChange={(e) =>
                              setForm({ ...form, vehicle: e.target.value })
                            }
                            className="w-full appearance-none rounded-2xl bg-[#F3F4F6] px-4 py-3.5 pr-10 text-sm text-black outline-none focus:bg-neutral-200/80"
                          >
                            <option value="Help me choose">
                              Help me choose
                            </option>
                            <option value="Flio Neo">Flio Neo</option>
                            <option value="Flio Pro">Flio Pro</option>
                            <option value="Flio Max">Flio Max</option>
                            <option value="Bheem Plus Shakthi">
                              Bheem Plus Shakthi
                            </option>
                          </select>
                          <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-neutral-500" />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="calc-modal-pin"
                          className="mb-2 block text-sm font-medium text-black"
                        >
                          PIN code *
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
                          placeholder="641659"
                          className="w-full rounded-2xl bg-[#F3F4F6] px-4 py-3.5 text-sm text-black placeholder:text-neutral-400 outline-none focus:bg-neutral-200/80"
                        />
                      </div>

                      {modalMode === "quote" ? (
                        <div>
                          <label
                            htmlFor="calc-modal-message"
                            className="mb-2 block text-sm font-medium text-black"
                          >
                            Notes
                          </label>
                          <textarea
                            id="calc-modal-message"
                            rows={3}
                            value={form.message}
                            onChange={(e) =>
                              setForm({ ...form, message: e.target.value })
                            }
                            className="w-full resize-y rounded-2xl bg-[#F3F4F6] px-4 py-3 text-sm text-black outline-none focus:bg-neutral-200/80"
                          />
                        </div>
                      ) : (
                        <div>
                          <label
                            htmlFor="calc-modal-date"
                            className="mb-2 block text-sm font-medium text-black"
                          >
                            Preferred date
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
                            className="w-full rounded-2xl bg-[#F3F4F6] px-4 py-3.5 text-sm text-black outline-none focus:bg-neutral-200/80"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-4">
                      <input
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        placeholder="Full name *"
                        className="w-full rounded-2xl bg-[#F3F4F6] px-4 py-3.5 text-sm text-black placeholder:text-neutral-400 outline-none focus:bg-neutral-200/80"
                      />
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="Phone number *"
                        className="w-full rounded-2xl bg-[#F3F4F6] px-4 py-3.5 text-sm text-black placeholder:text-neutral-400 outline-none focus:bg-neutral-200/80"
                      />
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="Email address"
                        className="w-full rounded-2xl bg-[#F3F4F6] px-4 py-3.5 text-sm text-black placeholder:text-neutral-400 outline-none focus:bg-neutral-200/80"
                      />

                      <ConsentCheckboxes
                        agreeContact={form.agreeContact}
                        agreeOffers={form.agreeOffers}
                        onChange={(field, value) =>
                          setForm((prev) => ({ ...prev, [field]: value }))
                        }
                      />
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-2.5 rounded-2xl bg-[#F3F4F6] p-4 text-sm text-black">
                      <p>
                        <strong>Request:</strong>{" "}
                        {modalMode === "quote" ? "Quote" : "Test ride"}
                      </p>
                      <p>
                        <strong>Model:</strong> {form.vehicle}
                      </p>
                      <p>
                        <strong>PIN:</strong> {form.pinCode || "—"}
                      </p>
                      {modalMode === "test-ride" && form.preferredDate && (
                        <p>
                          <strong>Date:</strong> {form.preferredDate}
                        </p>
                      )}
                      <p>
                        <strong>Name:</strong> {form.fullName || "—"}
                      </p>
                      <p>
                        <strong>Phone:</strong> {form.phone || "—"}
                      </p>
                    </div>
                  )}

                  <div className="mt-auto pt-7">
                    <div className="flex items-center gap-3">
                      {step > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setStep((prev) => (prev - 1) as 1 | 2 | 3)
                          }
                          className="w-1/3 cursor-pointer rounded-full bg-[#F3F4F6] py-3.5 text-sm font-medium text-black transition hover:bg-neutral-200"
                        >
                          Back
                        </button>
                      )}
                      <button
                        type="submit"
                        className="w-full cursor-pointer rounded-full bg-black py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
                      >
                        {step === 3 ? "Done" : "Continue"}
                      </button>
                    </div>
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