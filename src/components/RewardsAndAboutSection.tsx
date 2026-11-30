import { useState } from 'react';
import { Award, CheckCircle2, ShieldCheck, Sprout } from 'lucide-react';
import { REWARD_BENEFITS, WHEAT_HARVEST_IMAGE } from '../data/agriData';

interface RewardsAndAboutSectionProps {
  rewardPoints: number;
  onRedeemReward: (id: string, cost: number, title: string) => void;
  redeemedIds: string[];
}

export function RewardsAndAboutSection({
  rewardPoints,
  onRedeemReward,
  redeemedIds,
}: RewardsAndAboutSectionProps) {
  const [redeemNote, setRedeemNote] = useState<string>('');

  const handleRedeem = (id: string, cost: number, title: string) => {
    if (rewardPoints < cost || redeemedIds.includes(id)) return;
    onRedeemReward(id, cost, title);
    setRedeemNote(`Redeemed "${title}". Voucher code sent to your AgriNyay passbook.`);
  };

  return (
    <>
      {/* Farmer Rewards & Harvest Benefits */}
      <section id="rewards" className="py-16 lg:py-20 bg-[#f8faf5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#2f6f1c] mb-2">
                Kisan Loyalty &amp; Input Rebates
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#11220e] text-balance">
                AgriNyay Harvest Rewards
              </h2>
              <p className="text-sm sm:text-base text-[#495c44] mt-2 leading-relaxed">
                Earn reward points on every verified digital sale and grade assay. Redeem points
                for zero-commission auctions, free soil testing, and seed rebates.
              </p>
            </div>

            <div className="inline-flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-[#174d1b] text-white shrink-0">
              <Award className="w-6 h-6 text-[#9BE62D] shrink-0" />
              <div>
                <p className="text-xs text-white/75">Available Farmer Points</p>
                <p className="text-2xl font-bold font-mono tabular-nums text-[#9BE62D]">
                  {rewardPoints.toLocaleString('en-IN')} pts
                </p>
              </div>
            </div>
          </div>

          {redeemNote && (
            <div className="mb-6 p-4 rounded-xl bg-[#e6f4de] border border-[#b7dfb0] text-sm font-semibold text-[#14532d] flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{redeemNote}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {REWARD_BENEFITS.map((benefit) => {
              const isRedeemed = redeemedIds.includes(benefit.id);
              const canAfford = rewardPoints >= benefit.pointsCost;

              return (
                <div
                  key={benefit.id}
                  className="rounded-2xl bg-white border border-[#dce5d7] p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-medium text-[#52654d]">{benefit.category}</p>
                    <h3 className="text-lg font-bold text-[#11220e] mt-1 leading-snug">
                      {benefit.title}
                    </h3>
                    <p className="text-sm font-bold text-[#15803d] mt-2">{benefit.benefitValue}</p>
                    <p className="text-xs text-[#4b5e46] mt-2.5 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#eef3ea] flex items-center justify-between gap-2">
                    <span className="font-mono tabular-nums text-xs font-bold text-[#174d1b]">
                      {benefit.pointsCost} pts
                    </span>
                    <button
                      type="button"
                      disabled={isRedeemed || !canAfford}
                      onClick={() => handleRedeem(benefit.id, benefit.pointsCost, benefit.title)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isRedeemed
                          ? 'bg-[#e6f4de] text-[#15803d] cursor-default'
                          : canAfford
                            ? 'bg-[#9BE62D] hover:bg-[#8cd622] text-[#102909]'
                            : 'bg-[#edf2ea] text-[#7c8e77] cursor-not-allowed'
                      }`}
                    >
                      {isRedeemed ? 'Claimed' : canAfford ? 'Redeem Benefit' : 'Need More Pts'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About AgriNyay & Impact Proof */}
      <section id="about" className="py-16 lg:py-20 bg-white border-t border-[#e3ebde]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#2f6f1c] mb-2">
                  About AgriNyay
                </p>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#11220e] text-balance">
                  Fair Price Discovery Built Around the Farmer
                </h2>
                <p className="text-sm sm:text-base text-[#495c44] mt-3 leading-relaxed">
                  For decades, smallholder farmers brought harvests to local mandis without knowing
                  prevailing buyer rates in neighboring districts—leading to distress sales and
                  cascading middleman deductions. AgriNyay replaces opaque chalk-slip auctions with
                  live APMC price transparency and direct competitive bidding from verified millers,
                  exporters, and food processors.
                </p>
              </div>

              {/* Clean 2x2 Quantified Impact Grid */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    metric: '+14.8%',
                    label: 'Average realization above local mandi floor in Kharif 2026',
                  },
                  {
                    metric: '24 hrs',
                    label: 'Direct-to-bank escrow payout upon weighbridge confirmation',
                  },
                  {
                    metric: '180+',
                    label: 'Connected APMC & FPO collection mandis across 11 states',
                  },
                  {
                    metric: '₹142 Cr',
                    label: 'Cumulative transparent crop volume settled cleanly',
                  },
                ].map((stat) => (
                  <div
                    key={stat.metric}
                    className="rounded-xl bg-[#f8faf5] border border-[#e0e9da] p-4"
                  >
                    <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-[#174d1b]">
                      {stat.metric}
                    </p>
                    <p className="text-xs text-[#4b5e46] mt-1 leading-relaxed">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Attributable Farmer Outcome Statement */}
              <blockquote className="rounded-2xl bg-[#f2f8ed] border border-[#d6e7cb] p-5">
                <p className="text-sm text-[#1c3318] leading-relaxed">
                  “Before AgriNyay, we had to accept whatever rate the local trader quoted at dusk.
                  Last month our cooperative listed 500 quintals of Sharbati wheat directly, received
                  three competing mill bids in 40 minutes, and earned ₹195 more per quintal.”
                </p>
                <footer className="mt-3 text-xs font-semibold text-[#174d1b]">
                  Harbhajan Singh · Secretary, Narmada Kisan Producer Organization (Sehore, MP)
                </footer>
              </blockquote>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl overflow-hidden border border-[#dce5d7] bg-[#102909] text-white">
              <div className="h-64 lg:h-72 overflow-hidden">
                <img
                  src={WHEAT_HARVEST_IMAGE}
                  alt="Golden wheat grain sacks inspected for fair-price grading"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5 text-[#9BE62D] text-sm font-bold">
                    <Sprout className="w-5 h-5 shrink-0" />
                    <span>Three-Step Fair Settlement</span>
                  </div>
                  <ol className="space-y-2.5 text-xs sm:text-sm text-white/85">
                    <li>01. Check live district &amp; neighboring mandi benchmarks in real time.</li>
                    <li>02. List graded produce with a protected minimum reserve price.</li>
                    <li>03. Accept the highest verified bid with escrow-backed payment security.</li>
                  </ol>
                </div>
                <div className="pt-4 border-t border-white/15 flex items-center gap-2.5 text-xs text-white/80">
                  <ShieldCheck className="w-4 h-4 text-[#9BE62D] shrink-0" />
                  <span>Every buyer undergoes GST, APMC license, and escrow verification.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
