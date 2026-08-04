import { useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, CheckCircle2, Clock, PartyPopper, Phone, User, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { whatsappLink } from "@/config/siteConfig";

const timeSlots = [
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM",
  "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
  "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM",
  "9:00 PM", "9:30 PM", "10:00 PM", "10:30 PM",
  "11:00 PM",
];

const guestOptions = ["1", "2", "3", "4", "5", "6", "7", "8+"];

type FormState = {
  name: string;
  phone: string;
  guests: string;
  date: string;
  time: string;
  request: string;
};

const initial: FormState = {
  name: "",
  phone: "",
  guests: "2",
  date: "",
  time: "",
  request: "",
};

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

export function ReservationForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [sent, setSent] = useState(false);

  const minDate = useMemo(todayISO, []);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.time) return;
    const message = [
      "Hello Creamery Café! I'd like to reserve a table.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Guests: ${form.guests}`,
      `Date: ${form.date}`,
      `Time: ${form.time}`,
      form.request ? `Special request: ${form.request}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const reset = () => {
    setForm(initial);
    setSent(false);
  };

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card p-7 shadow-lifted sm:p-10">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex min-h-[26rem] flex-col items-center justify-center text-center"
          >
            <motion.div
              initial={{ scale: 0.5, rotate: -12 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 200, damping: 14 }}
              className="flex h-24 w-24 items-center justify-center rounded-full bg-[#1FAF5A]/12 text-[#178E49]"
            >
              <PartyPopper className="h-12 w-12" />
            </motion.div>
            <h3 className="mt-6 font-display text-2xl font-semibold text-espresso-900">
              Table request sent!
            </h3>
            <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-creamtext">
              We've opened WhatsApp with your details — just hit send and we'll
              confirm your table shortly. See you soon!
            </p>
            <div className="mt-5 flex items-center gap-2 rounded-full bg-[#1FAF5A]/10 px-4 py-2 text-[0.8rem] font-semibold text-[#178E49]">
              <CheckCircle2 className="h-4 w-4" />
              Confirmation typically within minutes
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={reset}
              className="mt-8"
            >
              Make another reservation
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -14 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="res-name">Your name</Label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="res-name"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="Priya Sharma"
                    required
                    autoComplete="name"
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="res-phone">Phone number</Label>
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="res-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="res-guests">Guests</Label>
                <Select
                  value={form.guests}
                  onValueChange={(v) => set("guests", v)}
                >
                  <SelectTrigger id="res-guests" className="relative pl-10">
                    <Users className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted-foreground" />
                    <SelectValue placeholder="Select guests" />
                  </SelectTrigger>
                  <SelectContent>
                    {guestOptions.map((g) => (
                      <SelectItem key={g} value={g}>
                        {g} {g === "1" ? "guest" : "guests"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="res-date">Date</Label>
                <div className="relative">
                  <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="res-date"
                    type="date"
                    min={minDate}
                    value={form.date}
                    onChange={(e) => set("date", e.target.value)}
                    required
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="res-time">Preferred time</Label>
                <Select value={form.time} onValueChange={(v) => set("time", v)}>
                  <SelectTrigger id="res-time" className="relative pl-10">
                    <Clock className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted-foreground" />
                    <SelectValue placeholder="Pick a time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="res-request">Special request</Label>
                <Textarea
                  id="res-request"
                  value={form.request}
                  onChange={(e) => set("request", e.target.value)}
                  placeholder="Window seat, birthday cake, quiet corner…"
                  className="min-h-[6.5rem]"
                />
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full">
              Reserve My Table
            </Button>
            <p className="text-center text-[0.78rem] text-muted-foreground">
              Your request opens in WhatsApp for instant confirmation — no
              payment required.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}