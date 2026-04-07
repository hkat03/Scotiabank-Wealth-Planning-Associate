import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Receipt, 
  GraduationCap, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle 
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer
} from "recharts";

const data = [
  { name: "Age 60", "Conservative (4%)": 2.1, "Base Case (6%)": 2.6, "Optimistic (8%)": 3.2 },
  { name: "Age 65", "Conservative (4%)": 1.85, "Base Case (6%)": 2.45, "Optimistic (8%)": 3.15 },
  { name: "Age 70", "Conservative (4%)": 1.55, "Base Case (6%)": 2.25, "Optimistic (8%)": 3.05 },
  { name: "Age 75", "Conservative (4%)": 1.2, "Base Case (6%)": 1.95, "Optimistic (8%)": 2.85 },
  { name: "Age 80", "Conservative (4%)": 0.8, "Base Case (6%)": 1.55, "Optimistic (8%)": 2.5 },
  { name: "Age 85", "Conservative (4%)": 0.3, "Base Case (6%)": 1.0, "Optimistic (8%)": 2.0 },
  { name: "Age 90", "Conservative (4%)": 0.0, "Base Case (6%)": 0.35, "Optimistic (8%)": 1.35 },
];

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

export default function Home() {
  return (
    <div className="min-h-[100dvh] w-full font-sans selection:bg-primary selection:text-white">
      {/* SECTION 1 — HERO */}
      <section 
        className="bg-[#1A1A2E] text-white pt-32 pb-24 px-6 md:px-12"
        data-testid="hero-section"
      >
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="inline-block bg-primary text-white text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full mb-8">
              Financial Planning Case Study
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight mb-6">
              Total Wealth Plan — The Chen Family
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl font-light mb-16 leading-relaxed">
              A comprehensive scenario analysis across retirement, tax, education, and estate planning
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              { label: "Combined Income", value: "$420,000 / year" },
              { label: "Investable Assets", value: "$1.2M" },
              { label: "Retirement Target", value: "$180,000 / year" },
              { label: "Planning Horizon", value: "14 Years to Retirement" }
            ].map((stat, i) => (
              <FadeIn key={i} delay={0.1 * (i + 1)}>
                <div className="border-t border-gray-700 pt-4">
                  <div className="text-sm text-gray-400 mb-1">{stat.label}</div>
                  <div className="text-2xl font-serif text-white">{stat.value}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2 — CLIENT PROFILE */}
      <section className="bg-white py-24 px-6 md:px-12" data-testid="client-profile">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-serif font-bold text-[#1A1A2E] mb-12">Client Profile</h2>
            <div className="bg-white border border-gray-200 rounded-xl p-8 md:p-12 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-[#1A1A2E] mb-6">David & Sarah Chen</h3>
                  <div className="space-y-4 text-[#1A1A2E]">
                    <div className="flex flex-col border-b border-gray-100 pb-3">
                      <span className="text-sm text-muted">Ages</span>
                      <span className="font-medium">David 48, Sarah 46</span>
                    </div>
                    <div className="flex flex-col border-b border-gray-100 pb-3">
                      <span className="text-sm text-muted">Occupations</span>
                      <span className="font-medium">David — Senior Engineer at a tech firm<br/>Sarah — Dental Practice Owner</span>
                    </div>
                    <div className="flex flex-col border-b border-gray-100 pb-3">
                      <span className="text-sm text-muted">Financials</span>
                      <span className="font-medium">Combined income: $420,000/year<br/>Current investable assets: $1.2M</span>
                    </div>
                    <div className="flex flex-col pb-3">
                      <span className="text-sm text-muted">Risk Tolerance</span>
                      <span className="font-medium">Moderate-Growth</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-serif font-bold text-[#1A1A2E] mb-4">Primary Goals</h4>
                  <ul className="space-y-4">
                    {[
                      "Retire at 60 with $180,000/year after-tax income",
                      "Fund two children's university education",
                      "Minimize tax on Sarah's corporate retained earnings",
                      "Establish an estate plan"
                    ].map((goal, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="mt-1 min-w-4 text-primary">
                          <CheckCircle2 size={16} />
                        </div>
                        <span className="text-[#1A1A2E] leading-relaxed">{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 3 — PLANNING FRAMEWORK */}
      <section className="bg-white pb-24 px-6 md:px-12" data-testid="planning-framework">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-serif font-bold text-[#1A1A2E] mb-12">Planning Framework</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Retirement Planning",
                  icon: TrendingUp,
                  desc: "Projecting whether the Chens' current savings rate and asset allocation can sustain $180,000/year in after-tax retirement income from age 60 to 90. Scenario modelling across conservative, base, and optimistic return assumptions."
                },
                {
                  title: "Tax Strategy",
                  icon: Receipt,
                  desc: "Sarah's dental corporation holds $380,000 in retained earnings. Analysis covers optimal salary vs. dividend mix, corporate investment strategy, and lifetime capital gains exemption eligibility on a future sale."
                },
                {
                  title: "Education Planning",
                  icon: GraduationCap,
                  desc: "Two children, ages 14 and 11, require university funding. RESP optimization, grant maximization, and projected shortfall analysis across different post-secondary cost scenarios."
                },
                {
                  title: "Estate Planning",
                  icon: ShieldCheck,
                  desc: "Review of beneficiary designations, insurance coverage adequacy, will structure, and strategies to minimize probate and ensure tax-efficient wealth transfer to the next generation."
                }
              ].map((card, i) => (
                <div key={i} className="bg-[#F7F7F7] p-8 rounded-xl hover:-translate-y-1 transition-transform duration-300">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary shadow-sm mb-6">
                    <card.icon size={24} />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#1A1A2E] mb-3">{card.title}</h3>
                  <p className="text-muted leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 4 — RETIREMENT SCENARIO ANALYSIS */}
      <section className="bg-[#F7F7F7] py-24 px-6 md:px-12" data-testid="retirement-chart">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-serif font-bold text-[#1A1A2E] mb-4">Retirement Projections — Three Scenarios</h2>
            <p className="text-muted mb-12">Projected Portfolio Value at Retirement ($M) — $180,000/year withdrawal</p>
            
            <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200">
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#6B6B6B', fontSize: 14 }}
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false}
                      tick={{ fill: '#6B6B6B', fontSize: 14 }}
                      dx={-10}
                    />
                    <Tooltip 
                      cursor={{ fill: '#F3F4F6' }}
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                    <ReferenceLine 
                      y={0.5} 
                      stroke="#EC111A" 
                      strokeDasharray="5 5" 
                      label={{ position: 'top', value: 'Minimum Safety Buffer ($0.5M)', fill: '#EC111A', fontSize: 12, fontWeight: 600 }} 
                    />
                    <Bar dataKey="Conservative (4%)" fill="#EC111A" radius={[4, 4, 0, 0]} maxBarSize={40} />
                    <Bar dataKey="Base Case (6%)" fill="#1A1A2E" radius={[4, 4, 0, 0]} maxBarSize={40} />
                    <Bar dataKey="Optimistic (8%)" fill="#27AE60" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <p className="text-sm text-muted mt-6 italic">
              Note: Base case assumes 6% nominal return, 2.5% inflation, CPP at 65 ($18,000/year each), and OAS at 65 ($8,500/year each).
            </p>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 5 — TAX STRATEGY */}
      <section className="bg-white py-24 px-6 md:px-12" data-testid="tax-strategy">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-serif font-bold text-[#1A1A2E] mb-12">Corporate Tax Strategy — Sarah's Dental Corporation</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="border border-gray-200 rounded-xl p-8 bg-[#F7F7F7]">
                <h3 className="text-xl font-serif font-bold text-[#1A1A2E] mb-6 border-b border-gray-200 pb-4">Current Structure</h3>
                <ul className="space-y-4">
                  <li className="flex justify-between items-center"><span className="text-muted">Corporate retained earnings</span><span className="font-medium text-[#1A1A2E]">$380,000</span></li>
                  <li className="flex justify-between items-center"><span className="text-muted">Current salary</span><span className="font-medium text-[#1A1A2E]">$180,000</span></li>
                  <li className="flex justify-between items-center"><span className="text-muted">Dividend paid to Sarah</span><span className="font-medium text-[#1A1A2E]">$40,000</span></li>
                  <li className="flex justify-between items-center"><span className="text-muted">Effective family tax rate</span><span className="font-medium text-[#1A1A2E]">~38%</span></li>
                </ul>
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-[#EC111A] text-sm font-medium"><span className="font-bold">Issue:</span> Passive investment income in corp triggering small business deduction grind</p>
                </div>
              </div>

              <div className="border-2 border-[#1A1A2E] rounded-xl p-8 bg-[#1A1A2E] text-white shadow-lg">
                <h3 className="text-xl font-serif font-bold mb-6 border-b border-gray-700 pb-4">Recommended Structure</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="text-[#27AE60] shrink-0 mt-0.5" size={18} />
                    <span className="text-gray-300">Optimize salary to $165,000 <span className="text-white font-medium">(maximize RRSP room)</span></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="text-[#27AE60] shrink-0 mt-0.5" size={18} />
                    <span className="text-gray-300">Introduce spousal dividend splitting to David</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="text-[#27AE60] shrink-0 mt-0.5" size={18} />
                    <span className="text-gray-300">Invest retained earnings in corporate-class funds to reduce passive income threshold impact</span>
                  </li>
                </ul>
                <div className="mt-6 pt-6 border-t border-gray-700 space-y-3">
                  <div className="flex justify-between items-center"><span className="text-gray-400 text-sm">Projected effective family tax rate</span><span className="font-medium">~32%</span></div>
                  <div className="flex justify-between items-center"><span className="text-gray-400 text-sm">Annual tax saving</span><span className="text-[#27AE60] font-bold text-lg">~$25,200</span></div>
                </div>
              </div>
            </div>

            <div className="bg-[#fdecea] border-l-4 border-[#EC111A] p-6 rounded-r-xl">
              <p className="text-[#1A1A2E] font-medium">
                <span className="font-bold text-[#EC111A]">Key Insight:</span> Every $1 saved in annual tax, invested at 6% over 14 years until retirement, generates an additional $2.26 in retirement assets.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 6 — EDUCATION PLANNING */}
      <section className="bg-[#F7F7F7] py-24 px-6 md:px-12" data-testid="education-table">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-serif font-bold text-[#1A1A2E] mb-12">RESP & Education Funding Analysis</h2>
            
            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm bg-white mb-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#1A1A2E] text-white">
                    <th className="p-4 font-medium text-sm">Child</th>
                    <th className="p-4 font-medium text-sm">Age</th>
                    <th className="p-4 font-medium text-sm">Years to University</th>
                    <th className="p-4 font-medium text-sm">RESP Balance Today</th>
                    <th className="p-4 font-medium text-sm">Annual Contribution</th>
                    <th className="p-4 font-medium text-sm">Projected Balance at 18</th>
                    <th className="p-4 font-medium text-sm">Estimated Cost</th>
                    <th className="p-4 font-medium text-sm">Surplus / Shortfall</th>
                  </tr>
                </thead>
                <tbody className="text-[#1A1A2E]">
                  <tr className="border-b border-gray-100">
                    <td className="p-4 font-medium">Emma Chen</td>
                    <td className="p-4">14</td>
                    <td className="p-4">4 years</td>
                    <td className="p-4">$42,000</td>
                    <td className="p-4">$2,500/year</td>
                    <td className="p-4">$54,800</td>
                    <td className="p-4">$80,000</td>
                    <td className="p-4 bg-[#fdecea] text-[#EC111A] font-bold">Shortfall: $25,200</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium">Liam Chen</td>
                    <td className="p-4">11</td>
                    <td className="p-4">7 years</td>
                    <td className="p-4">$28,000</td>
                    <td className="p-4">$2,500/year</td>
                    <td className="p-4">$58,400</td>
                    <td className="p-4">$88,000</td>
                    <td className="p-4 bg-[#fdecea] text-[#EC111A] font-bold">Shortfall: $29,600</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-sm text-muted mb-8 italic">
              Projections assume 5% annual growth. Cost estimates based on 4-year program at a Canadian university including tuition, housing, and living expenses at 3% annual inflation.
            </p>

            <div className="bg-white border-l-4 border-[#EC111A] p-6 shadow-sm rounded-r-xl">
              <p className="text-[#1A1A2E]">
                <span className="font-bold text-[#EC111A]">Recommendation:</span> Increase annual RESP contribution to $4,000/year per child to close projected shortfalls. Maximize CESG grants ($500/year per child) and consider family RESP structure for flexibility.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 7 — ESTATE PLANNING */}
      <section className="bg-white py-24 px-6 md:px-12" data-testid="estate-planning">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-serif font-bold text-[#1A1A2E] mb-12">Estate Planning Snapshot</h2>
            
            <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              {[
                {
                  icon: <CheckCircle2 className="text-[#27AE60]" size={24} />,
                  topic: "Wills",
                  status: "Both wills in place, last updated 2019",
                  recommendation: "Update to reflect current asset values and appoint guardian for minor children",
                  bg: "bg-white"
                },
                {
                  icon: <AlertTriangle className="text-amber-500" size={24} />,
                  topic: "Life Insurance",
                  status: "David: $500,000 term. Sarah: none",
                  recommendation: "Sarah requires $1.2M coverage given business ownership and income replacement needs",
                  bg: "bg-[#F7F7F7]"
                },
                {
                  icon: <AlertTriangle className="text-amber-500" size={24} />,
                  topic: "Beneficiary Designations",
                  status: "RRSP beneficiaries not updated since 2015",
                  recommendation: "Update to spouse as primary, children as contingent. Review TFSA designations.",
                  bg: "bg-white"
                },
                {
                  icon: <CheckCircle2 className="text-[#27AE60]" size={24} />,
                  topic: "Power of Attorney",
                  status: "In place for both",
                  recommendation: "Review scope — recommend separate financial and personal care POAs",
                  bg: "bg-[#F7F7F7]"
                }
              ].map((row, i) => (
                <div key={i} className={`flex flex-col md:flex-row items-start md:items-center gap-6 p-6 ${row.bg} ${i !== 3 ? 'border-b border-gray-200' : ''}`}>
                  <div className="flex-shrink-0">{row.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-serif font-bold text-[#1A1A2E] text-lg">{row.topic}</h4>
                    <p className="text-sm text-muted mt-1">Current: {row.status}</p>
                  </div>
                  <div className="flex-1 md:border-l md:border-gray-300 md:pl-6 mt-4 md:mt-0">
                    <p className="text-[#1A1A2E] font-medium text-sm">Action: {row.recommendation}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 8 — PRIORITY ACTION PLAN */}
      <section className="bg-[#F7F7F7] py-24 px-6 md:px-12" data-testid="action-plan">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-serif font-bold text-[#1A1A2E] mb-12">Priority Action Plan</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  badge: "HIGH",
                  badgeClass: "bg-[#EC111A] text-white",
                  title: "Maximize RRSP Contributions",
                  action: "Increase David's RRSP contribution to $29,000/year to reduce taxable income immediately."
                },
                {
                  badge: "HIGH",
                  badgeClass: "bg-[#EC111A] text-white",
                  title: "Corporate Tax Restructure",
                  action: "Implement salary/dividend split and spousal dividend strategy to save ~$25,200/year in tax."
                },
                {
                  badge: "HIGH",
                  badgeClass: "bg-[#EC111A] text-white",
                  title: "Sarah's Life Insurance",
                  action: "Obtain $1.2M term policy for Sarah given business ownership obligations."
                },
                {
                  badge: "MEDIUM",
                  badgeClass: "bg-[#1A1A2E] text-white",
                  title: "RESP Top-Up",
                  action: "Increase contributions to $4,000/year per child to close university funding shortfalls."
                },
                {
                  badge: "MEDIUM",
                  badgeClass: "bg-[#1A1A2E] text-white",
                  title: "Update Estate Documents",
                  action: "Refresh wills, beneficiary designations, and POAs to reflect current family and asset situation."
                },
                {
                  badge: "MEDIUM",
                  badgeClass: "bg-[#1A1A2E] text-white",
                  title: "Retirement Income Model",
                  action: "Revisit withdrawal sequencing (RRSP, TFSA, corporate) annually to optimize after-tax retirement income."
                }
              ].map((card, i) => (
                <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full mb-4 inline-block tracking-wide ${card.badgeClass}`}>
                    {card.badge} PRIORITY
                  </span>
                  <h3 className="text-xl font-serif font-bold text-[#1A1A2E] mb-3">{card.title}</h3>
                  <p className="text-muted leading-relaxed">{card.action}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SECTION 9 — ABOUT */}
      <section className="bg-[#1A1A2E] text-white py-24 px-6 md:px-12" data-testid="about-section">
        <div className="max-w-5xl mx-auto text-center">
          <FadeIn>
            <div className="w-16 h-1 bg-[#EC111A] mx-auto mb-10"></div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">
              Built by Haitham Katkhuda
            </h2>
            <p className="text-gray-300 mb-2">
              Honours BA, Economics and Public Policy, University of Toronto (2025)
            </p>
            <p className="text-gray-400 mb-12 italic">
              Applying for Total Wealth Planning Associate — Scotiabank
            </p>
            
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Financial Planning",
                "Retirement Modelling",
                "Tax Strategy",
                "Estate Planning",
                "RESP Optimization",
                "Excel",
                "Python",
                "Bloomberg Terminal"
              ].map((skill, i) => (
                <span key={i} className="bg-[#EC111A] text-white px-4 py-1.5 rounded-full text-sm font-medium shadow-sm">
                  {skill}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
