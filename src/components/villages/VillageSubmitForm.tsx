"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Badge } from "@/components/ui/Badge";
import { villageTypes, regenerativePractices } from "@/lib/constants";
import { villageSubmitSchema } from "@/lib/validations";
import type { z } from "zod";
import { Loader2, CheckCircle } from "lucide-react";

type FormData = z.infer<typeof villageSubmitSchema>;

export function VillageSubmitForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [selectedPractices, setSelectedPractices] = useState<string[]>([]);

  const { register, handleSubmit, formState: { errors, isSubmitting }, trigger } = useForm<FormData>({
    resolver: zodResolver(villageSubmitSchema),
  });

  const nextStep = async () => {
    const fields: (keyof FormData)[][] = [["name", "type", "description"], ["country", "region", "latitude", "longitude"]];
    const valid = await trigger(fields[step - 1]);
    if (valid) setStep(step + 1);
  };

  const onSubmit = async (data: FormData) => {
    const res = await fetch("/api/villages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, practices: selectedPractices }),
    });
    if (res.ok) setSubmitted(true);
  };

  const togglePractice = (id: string) => {
    setSelectedPractices((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle className="w-16 h-16 text-leaf mx-auto mb-4" />
        <h2 className="font-serif text-2xl text-charcoal mb-2">Village Submitted!</h2>
        <p className="text-muted">Thank you! Our team will review your submission and get back to you.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Step indicators */}
      <div className="flex gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className={`h-1.5 flex-1 rounded-full ${s <= step ? "bg-leaf" : "bg-gray-200"}`} />
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <h2 className="font-serif text-xl text-charcoal">Basic Information</h2>
          <Input label="Village Name" {...register("name")} error={errors.name?.message} />
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">Type</label>
            <select {...register("type")} className="w-full px-3 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-leaf/20 focus:border-leaf">
              <option value="">Select type...</option>
              {villageTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
            {errors.type && <p className="text-sm text-red-600 mt-1">{errors.type.message}</p>}
          </div>
          <Textarea label="Description" {...register("description")} error={errors.description?.message} rows={5} />
          <Button type="button" onClick={nextStep}>Continue</Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h2 className="font-serif text-xl text-charcoal">Location</h2>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Country" {...register("country")} error={errors.country?.message} />
            <Input label="Region" {...register("region")} error={errors.region?.message} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="Latitude" type="number" step="any" {...register("latitude", { valueAsNumber: true })} error={errors.latitude?.message} />
            <Input label="Longitude" type="number" step="any" {...register("longitude", { valueAsNumber: true })} error={errors.longitude?.message} />
          </div>
          <Input label="Website (optional)" {...register("website")} />
          <Input label="Contact Email (optional)" type="email" {...register("contact_email")} />
          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={() => setStep(1)}>Back</Button>
            <Button type="button" onClick={nextStep}>Continue</Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <h2 className="font-serif text-xl text-charcoal">Regenerative Practices</h2>
          <p className="text-sm text-muted">Select the practices your community engages in.</p>
          <div className="flex flex-wrap gap-2">
            {regenerativePractices.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => togglePractice(p.name)}
                className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                  selectedPractices.includes(p.name)
                    ? "bg-leaf text-white border-leaf"
                    : "bg-white text-charcoal border-border hover:border-leaf"
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={() => setStep(2)}>Back</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Submit Village
            </Button>
          </div>
        </div>
      )}
    </form>
  );
}
