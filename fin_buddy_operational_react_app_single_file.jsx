import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  Wallet,
  PiggyBank,
  TrendingUp,
  Calendar as CalendarIcon,
  Users,
  Coins,
  Settings,
  Plus,
  IndianRupee,
  Receipt,
  Target,
  Bell,
  BarChart3,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  RadialBarChart,
  RadialBar,
} from "recharts";

// ---------- Demo Data (can be wired to APIs later) ----------
const spendingByCategory = [
  { name: "Food", value: 5400 },
  { name: "Transport", value: 1900 },
  { name: "Shopping", value: 3500 },
  { name: "Entertainment", value: 2400 },
  { name: "Bills", value: 4100 },
];

const monthlyCashflow = [
  { month: "Jun", inflow: 32000, outflow: 22000 },
  { month: "Jul", inflow: 34000, outflow: 23000 },
  { month: "Aug", inflow: 35500, outflow: 24000 },
  { month: "Sep", inflow: 36000, outflow: 26500 },
  { month: "Oct", inflow: 38000, outflow: 27100 },
  { month: "Nov", inflow: 40000, outflow: 28600 },
];

const investments = [
  { name: "MFs", value: 120000 },
  { name: "Stocks", value: 80000 },
  { name: "Gold", value: 25000 },
  { name: "FD/RD", value: 90000 },
];

const socialChallenges = [
  { name: "No-Sugar Week", members: 42, pot: 4200, progress: 0.68 },
  { name: "₹100/Day Save", members: 96, pot: 19200, progress: 0.41 },
  { name: "Taxi→Metro Swap", members: 28, pot: 5600, progress: 0.87 },
];

const goalTemplates = [
  { id: "trip", label: "Goa Trip", target: 15000, saved: 6200 },
  { id: "iphone", label: "New Phone", target: 60000, saved: 18000 },
  { id: "course", label: "Data Course", target: 12000, saved: 7200 },
];

const COLORS = ["#10b981", "#6366f1", "#f59e0b", "#ef4444", "#14b8a6", "#8b5cf6"];

// ---------- Utility ----------
const currency = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

// ---------- Small UI helpers ----------
const SectionTitle = ({ icon: Icon, title, subtitle }) => (
  <div className="flex items-start justify-between gap-4">
    <div>
      <div className="flex items-center gap-2">
        <Icon className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-semibold">{title}</h2>
      </div>
      {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
    </div>
    <Badge variant="secondary" className="rounded-full">Smart Coach</Badge>
  </div>
);

const KPI = ({ label, value, hint }) => (
  <Card className="rounded-2xl shadow-sm">
    <CardHeader className="pb-2">
      <CardTitle className="text-sm text-muted-foreground font-medium">{label}</CardTitle>
    </CardHeader>
    <CardContent className="pt-0">
      <div className="text-2xl font-bold">{value}</div>
      {hint && <div className="text-xs text-muted-foreground mt-1">{hint}</div>}
    </CardContent>
  </Card>
);

// ---------- Sections ----------
function DashboardSection({ cashBalance, onQuickAdd }) {
  const netSavings = useMemo(() => {
    const totalIn = monthlyCashflow.reduce((a, c) => a + c.inflow, 0);
    const totalOut = monthlyCashflow.reduce((a, c) => a + c.outflow, 0);
    return totalIn - totalOut;
  }, []);

  return (
    <div className="space-y-6">
      <SectionTitle icon={Home} title="FinBuddy Overview" subtitle="Your money, made friendly." />

      <div className="grid md:grid-cols-4 gap-3">
        <KPI label="Cash Maintained" value={currency(cashBalance)} hint="Available in wallet / bank" />
        <KPI label="This Month – Income" value={currency(monthlyCashflow.at(-1).inflow)} />
        <KPI label="This Month – Spends" value={currency(monthlyCashflow.at(-1).outflow)} />
        <KPI label="Net Savings (6 mo)" value={currency(netSavings)} />
      </div>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base"><BarChart3 className="h-4 w-4"/> Cashflow (6 months)</CardTitle>
        </CardHeader>
        <CardContent className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyCashflow}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(v) => currency(v)} />
              <Legend />
              <Line type="monotone" dataKey="inflow" stroke="#10b981" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="outflow" stroke="#ef4444" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base"><Receipt className="h-4 w-4"/> Spending by Category</CardTitle>
        </CardHeader>
        <CardContent className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={spendingByCategory} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100}>
                {spendingByCategory.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => currency(v)} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <QuickAdd cashBalance={cashBalance} onQuickAdd={onQuickAdd} />
    </div>
  );
}

function MoneyManagementSection() {
  return (
    <div className="space-y-6">
      <SectionTitle icon={Wallet} title="Money Management" subtitle="Budget, bills, and the cashflow calendar." />

      <Tabs defaultValue="budget" className="w-full">
        <TabsList className="grid grid-cols-3 rounded-xl">
          <TabsTrigger value="budget">Budget</TabsTrigger>
          <TabsTrigger value="bills">Bills</TabsTrigger>
          <TabsTrigger value="calendar">Cashflow Calendar</TabsTrigger>
        </TabsList>
        <TabsContent value="budget" className="space-y-4">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Monthly Budget</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-3">
              {spendingByCategory.map((row, i) => (
                <Card key={row.name} className="rounded-xl border-dashed">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">{row.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl font-semibold">{currency(row.value)}</div>
                    <div className="h-2 bg-muted rounded-full mt-2">
                      <div
                        className="h-2 rounded-full"
                        style={{ width: Math.min(100, (row.value / 6000) * 100) + "%", backgroundColor: COLORS[i % COLORS.length] }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">Budget cap: {currency(6000)}</div>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="bills" className="space-y-4">
          <BillList />
        </TabsContent>
        <TabsContent value="calendar">
          <CashflowCalendar />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function SpendingSection() {
  return (
    <div className="space-y-6">
      <SectionTitle icon={Receipt} title="Spending Management" subtitle="Track spends, get alerts, and cut waste." />
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Bell className="h-4 w-4"/> Smart Alerts</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-3">
          <SmartAlert text="Spike in Food spends this week (+18%)." />
          <SmartAlert text="3 subscriptions renew next week (₹899 total)." />
          <SmartAlert text="Round-up savings ready: ₹126 to Micro Goals." />
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Sparkles className="h-4 w-4"/> AI Insights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>🍵 Swap 2 café runs for home brews → save ~ {currency(480)} / week.</p>
          <p>🚗 Take Metro twice this week → save ~ {currency(220)} and 1.2kg CO₂.</p>
          <p>📦 Cancel idle subscription: "Stream+" (unused 45 days) → {currency(299)} / month.</p>
        </CardContent>
      </Card>
    </div>
  );
}

function InvestmentSection() {
  const total = investments.reduce((a, c) => a + c.value, 0);
  return (
    <div className="space-y-6">
      <SectionTitle icon={TrendingUp} title="Investments" subtitle="Track and rebalance with simple nudges." />

      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Portfolio Split</CardTitle>
          </CardHeader>
          <CardContent className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={investments}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(v) => currency(v)} />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {investments.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
          <CardFooter className="text-sm text-muted-foreground">Total: <span className="font-semibold ml-1">{currency(total)}</span></CardFooter>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Coach Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Rebalance: Lower FD by 5%, add to index MFs for long-term growth.</p>
            <p>• SIP suggestion: {currency(3000)} / month → Nifty 50 index fund.</p>
            <p>• Rainy-day: keep {currency(60000)} in liquid funds (6 months expenses).</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function GoalsSection() {
  const progressData = goalTemplates.map((g) => ({ name: g.label, value: Math.round((g.saved / g.target) * 100) }));
  return (
    <div className="space-y-6">
      <SectionTitle icon={Target} title="Micro Goals" subtitle="Tiny targets, big wins." />

      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Progress Radar</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="20%" outerRadius="90%" data={progressData}>
                <RadialBar minAngle={15} clockWise dataKey="value" />
                <Legend />
                <Tooltip formatter={(v) => `${v}%`} />
              </RadialBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Create / Manage Goals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {goalTemplates.map((g, i) => (
              <div key={g.id} className="p-3 rounded-xl border flex items-center gap-4">
                <div className="w-20 text-sm">
                  <div className="font-semibold">{g.label}</div>
                  <div className="text-muted-foreground">{currency(g.saved)} / {currency(g.target)}</div>
                </div>
                <div className="h-2 flex-1 bg-muted rounded-full">
                  <div className="h-2 rounded-full" style={{ width: `${(g.saved / g.target) * 100}%`, backgroundColor: COLORS[i % COLORS.length] }} />
                </div>
                <Button variant="secondary" size="sm">Boost</Button>
              </div>
            ))}
            <div className="grid grid-cols-3 gap-2">
              <Input placeholder="Goal name" />
              <Input placeholder="Target (₹)" type="number" />
              <Button><Plus className="h-4 w-4 mr-1"/>Add</Button>
            </div>
            <p className="text-xs text-muted-foreground">Tip: Turn on round-ups to auto-fund goals with spare change.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function CalendarSection() {
  return (
    <div className="space-y-6">
      <SectionTitle icon={CalendarIcon} title="Cashflow Calendar" subtitle="Paydays, bills, and goals in one view." />
      <CashflowCalendar />
    </div>
  );
}

function SocialSection() {
  return (
    <div className="space-y-6">
      <SectionTitle icon={Users} title="Social Saving" subtitle="Challenges with friends that actually save money." />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {socialChallenges.map((c, i) => (
          <Card key={i} className="rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{c.name}</span>
                <Badge className="rounded-full">{c.members} joined</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground">Savings Pot: <span className="font-semibold">{currency(c.pot)}</span></div>
              <div className="h-2 bg-muted rounded-full mt-3">
                <div className="h-2 rounded-full" style={{ width: `${c.progress * 100}%`, backgroundColor: COLORS[i % COLORS.length] }} />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Join Challenge</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

function CashMaintainedSection({ ledger, onAdd }) {
  const balance = ledger.reduce((a, t) => a + (t.type === "in" ? t.amount : -t.amount), 0);
  return (
    <div className="space-y-6">
      <SectionTitle icon={Coins} title="Cash Maintained" subtitle="Quick ledger for wallet & petty cash." />

      <div className="grid md:grid-cols-3 gap-4">
        <KPI label="Current Balance" value={currency(balance)} />
        <KPI label="Inflow (30d)" value={currency(ledger.filter(l=>l.type==='in').reduce((a,c)=>a+c.amount,0))} />
        <KPI label="Outflow (30d)" value={currency(ledger.filter(l=>l.type==='out').reduce((a,c)=>a+c.amount,0))} />
      </div>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Add Entry</CardTitle>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-5 gap-2">
          <div className="sm:col-span-2">
            <Label className="text-xs">Label</Label>
            <Input id="entry-label" placeholder="e.g., Uber refund / Groceries" />
          </div>
          <div className="sm:col-span-2">
            <Label className="text-xs">Amount (₹)</Label>
            <Input id="entry-amount" type="number" placeholder="500" />
          </div>
          <div className="sm:col-span-1 flex items-end gap-2">
            <Button className="w-full" onClick={() => onAdd({ type: "in" })}><Plus className="h-4 w-4 mr-1"/>In</Button>
            <Button variant="secondary" className="w-full" onClick={() => onAdd({ type: "out" })}>Out</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Recent Entries</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {ledger.length === 0 && <p className="text-sm text-muted-foreground">No entries yet. Add your first transaction above.</p>}
          {ledger.map((t, i) => (
            <div key={i} className="flex items-center justify-between p-3 border rounded-xl">
              <div className="flex items-center gap-3">
                {t.type === "in" ? <IndianRupee className="h-4 w-4 text-emerald-600"/> : <IndianRupee className="h-4 w-4 text-rose-600"/>}
                <div>
                  <div className="font-medium">{t.label}</div>
                  <div className="text-xs text-muted-foreground">{new Date(t.date).toLocaleString("en-IN")}</div>
                </div>
              </div>
              <div className={`font-semibold ${t.type === "in" ? "text-emerald-600" : "text-rose-600"}`}>
                {t.type === "in" ? "+" : "-"}{currency(t.amount)}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function SettingsSection() {
  return (
    <div className="space-y-6">
      <SectionTitle icon={Settings} title="Settings" subtitle="Personalize your coach." />
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-4">
          <div className="flex items-center justify-between border rounded-xl p-3">
            <div>
              <div className="font-medium">Round-up Savings</div>
              <div className="text-xs text-muted-foreground">Spare change → goals</div>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between border rounded-xl p-3">
            <div>
              <div className="font-medium">Spending Alerts</div>
              <div className="text-xs text-muted-foreground">Detect spikes & renewals</div>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between border rounded-xl p-3">
            <div>
              <div className="font-medium">Dark Mode</div>
              <div className="text-xs text-muted-foreground">Auto at night</div>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Learning Hub</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p className="flex items-center gap-2"><BookOpen className="h-4 w-4"/> SIP vs Lumpsum — what suits Gen Z cashflows?</p>
          <p className="flex items-center gap-2"><BookOpen className="h-4 w-4"/> How to read expense ratios in index funds.</p>
          <p className="flex items-center gap-2"><BookOpen className="h-4 w-4"/> Student credit cards without annual fees.</p>
        </CardContent>
      </Card>
    </div>
  );
}

// ---------- Reusable blocks ----------
function QuickAdd({ cashBalance, onQuickAdd }) {
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState("");
  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base"><Plus className="h-4 w-4"/> Quick Add (affects Cash Maintained)</CardTitle>
      </CardHeader>
      <CardContent className="grid md:grid-cols-5 gap-2">
        <div className="md:col-span-2">
          <Label className="text-xs">Label</Label>
          <Input value={label} onChange={(e)=>setLabel(e.target.value)} placeholder="e.g., Snack / Reimbursement" />
        </div>
        <div className="md:col-span-2">
          <Label className="text-xs">Amount (₹)</Label>
          <Input type="number" value={amount} onChange={(e)=>setAmount(e.target.value)} placeholder="200" />
        </div>
        <div className="md:col-span-1 flex items-end gap-2">
          <Button className="w-full" onClick={()=>{onQuickAdd({label, amount: Number(amount)||0, type:'in'}); setLabel(""); setAmount("");}}>In</Button>
          <Button variant="secondary" className="w-full" onClick={()=>{onQuickAdd({label, amount: Number(amount)||0, type:'out'}); setLabel(""); setAmount("");}}>Out</Button>
        </div>
      </CardContent>
      <CardFooter className="text-xs text-muted-foreground">Current cash: {currency(cashBalance)}</CardFooter>
    </Card>
  );
}

function SmartAlert({ text }) {
  return (
    <div className="p-3 border rounded-xl flex items-center gap-2">
      <Bell className="h-4 w-4 text-amber-500"/>
      <span className="text-sm">{text}</span>
    </div>
  );
}

function BillList() {
  const bills = [
    { name: "Spotify Student", date: "15 Nov", amount: 59 },
    { name: "Phone", date: "18 Nov", amount: 399 },
    { name: "Wi‑Fi", date: "22 Nov", amount: 699 },
  ];
  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle>Upcoming Bills</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {bills.map((b, i) => (
          <div key={i} className="flex items-center justify-between p-3 border rounded-xl">
            <div className="flex items-center gap-3">
              <Receipt className="h-4 w-4"/>
              <div>
                <div className="font-medium">{b.name}</div>
                <div className="text-xs text-muted-foreground">Due {b.date}</div>
              </div>
            </div>
            <div className="font-semibold">{currency(b.amount)}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function CashflowCalendar() {
  // Simple 2-week view mock (infographic style)
  const days = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });
  const paydays = new Set([3, 10]); // offsets from today for demo
  const billOffsets = new Map([
    [5, { name: "Wi‑Fi", amount: 699 }],
    [8, { name: "Phone", amount: 399 }],
  ]);

  return (
    <div className="grid grid-cols-2 md:grid-cols-7 gap-2">
      {days.map((d, i) => {
        const isPayday = paydays.has(i);
        const bill = billOffsets.get(i);
        return (
          <div key={i} className="rounded-2xl p-3 border">
            <div className="text-xs text-muted-foreground">{d.toLocaleDateString("en-IN", { weekday: "short" })}</div>
            <div className="text-lg font-semibold">{d.getDate()}</div>
            {isPayday && (
              <Badge className="mt-2 bg-emerald-600 hover:bg-emerald-600">Payday {currency(20000)}</Badge>
            )}
            {bill && (
              <Badge variant="secondary" className="mt-2">Bill: {bill.name} {currency(bill.amount)}</Badge>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ---------- Bottom Navigation ----------
const NAV = [
  { key: "home", label: "Home", icon: Home },
  { key: "money", label: "Money", icon: Wallet },
  { key: "spending", label: "Spends", icon: Receipt },
  { key: "invest", label: "Invest", icon: TrendingUp },
  { key: "goals", label: "Goals", icon: PiggyBank },
  { key: "calendar", label: "Calendar", icon: CalendarIcon },
  { key: "social", label: "Social", icon: Users },
  { key: "cash", label: "Cash", icon: Coins },
  { key: "settings", label: "Settings", icon: Settings },
];

// ---------- Root App ----------
export default function FinBuddyApp() {
  const [tab, setTab] = useState("home");
  const [ledger, setLedger] = useState([
    { type: "in", label: "Wallet Top-up", amount: 2000, date: Date.now() - 86400000 * 2 },
    { type: "out", label: "Snacks", amount: 120, date: Date.now() - 86400000 * 2 },
    { type: "out", label: "Auto", amount: 90, date: Date.now() - 86400000 * 1 },
  ]);

  const cashBalance = ledger.reduce((a, t) => a + (t.type === "in" ? t.amount : -t.amount), 0);

  const onQuickAdd = (t) => {
    if (!t || !t.label || !t.amount) return;
    setLedger((prev) => [...prev, { ...t, date: Date.now() }]);
  };

  const onCashAdd = ({ type }) => {
    const label = document.getElementById("entry-label")?.value?.trim();
    const amt = Number(document.getElementById("entry-amount")?.value || 0);
    if (!label || !amt) return;
    setLedger((prev) => [...prev, { type, label, amount: amt, date: Date.now() }]);
    const l = document.getElementById("entry-label");
    const a = document.getElementById("entry-amount");
    if (l) l.value = "";
    if (a) a.value = "";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950">
      <div className="max-w-5xl mx-auto px-3 pb-24 pt-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          {/* Top header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-2xl bg-primary/10 grid place-content-center">
                <PiggyBank className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="text-lg font-semibold">FinBuddy</h1>
                <p className="text-xs text-muted-foreground">Smart Financial Coach for Gen Z</p>
              </div>
            </div>
            <Button variant="secondary" size="sm"><Sparkles className="h-4 w-4 mr-1"/>Ask Coach</Button>
          </div>

          {/* Section switcher */}
          <div className="space-y-6">
            {tab === "home" && <DashboardSection cashBalance={cashBalance} onQuickAdd={onQuickAdd} />}
            {tab === "money" && <MoneyManagementSection />}
            {tab === "spending" && <SpendingSection />}
            {tab === "invest" && <InvestmentSection />}
            {tab === "goals" && <GoalsSection />}
            {tab === "calendar" && <CalendarSection />}
            {tab === "social" && <SocialSection />}
            {tab === "cash" && <CashMaintainedSection ledger={ledger} onAdd={onCashAdd} />}
            {tab === "settings" && <SettingsSection />}
          </div>
        </motion.div>
      </div>

      {/* Bottom Nav */}
      <nav className="fixed bottom-3 left-1/2 -translate-x-1/2 w-[min(100%-1rem,64rem)]">
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur border rounded-2xl shadow-lg px-2 py-1 grid grid-cols-9">
          {NAV.map((n) => {
            const Icon = n.icon;
            const active = tab === n.key;
            return (
              <button
                key={n.key}
                onClick={() => setTab(n.key)}
                className={`flex flex-col items-center py-2 rounded-xl transition ${active ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
                aria-label={n.label}
              >
                <Icon className={`h-5 w-5 ${active ? "" : "opacity-80"}`} />
                <span className="text-[10px] mt-1">{n.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
