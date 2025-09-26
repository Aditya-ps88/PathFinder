import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Paperclip, Plus } from "lucide-react";

interface Subject {
  id: number;
  name: string;
  grade: string; // e.g., A+, A, B, C, D, E, F
}

const GRADE_POINTS: Record<string, number> = {
  O: 10,
  "A+": 10,
  A: 9,
  B: 8,
  C: 7,
  D: 6,
  E: 5,
  F: 0,
};

export default function Index() {
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: 1, name: "", grade: "" },
    { id: 2, name: "", grade: "" },
    { id: 3, name: "", grade: "" },
    { id: 4, name: "", grade: "" },
  ]);
  const [reportName, setReportName] = useState<string>("");

  const sgpa = useMemo(() => {
    const valid = subjects.filter((s) => s.grade in GRADE_POINTS);
    if (valid.length === 0) return null;
    const total = valid.reduce((sum, s) => sum + GRADE_POINTS[s.grade], 0);
    return +(total / valid.length).toFixed(2);
  }, [subjects]);

  const addSubject = () => {
    setSubjects((prev) => [
      ...prev,
      { id: prev.length + 1, name: "", grade: "" },
    ]);
  };

  const updateSubject = (idx: number, patch: Partial<Subject>) => {
    setSubjects((prev) => prev.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
  };

  const onUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setReportName(file.name);
  };

  return (
    <div className="container py-10">
      <div className="mx-auto max-w-3xl">
        <div className="relative rounded-3xl bg-card ring-1 ring-border/60 shadow-md overflow-hidden">
          <div className="h-14 w-full bg-accent text-accent-foreground rounded-t-3xl flex items-center px-6">
            <div className="font-extrabold tracking-widest text-sm">PATHFINDER</div>
          </div>

          <div className="p-6 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight mb-6">Semester 1</h2>

            <div className="space-y-5">
              {subjects.map((s, i) => (
                <div key={s.id} className="grid grid-cols-1 sm:grid-cols-5 gap-4 items-end">
                  <div className="sm:col-span-3">
                    <label className="block text-sm font-medium mb-1">
                      Subject:{i + 1} Name
                    </label>
                    <input
                      value={s.name}
                      onChange={(e) => updateSubject(i, { name: e.target.value })}
                      placeholder="ex:C programming"
                      className="w-full h-10 rounded-md border border-input bg-white/90 px-3 text-sm placeholder:text-muted-foreground/70 shadow-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium mb-1">Marks</label>
                    <div className="relative">
                      <select
                        value={s.grade}
                        onChange={(e) => updateSubject(i, { grade: e.target.value })}
                        className="w-full h-10 rounded-md border border-input bg-white/90 px-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent appearance-none"
                      >
                        <option value="" disabled>
                          ex:B
                        </option>
                        {Object.keys(GRADE_POINTS).map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-muted-foreground">▾</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={addSubject}
                className="flex items-center gap-2 text-primary font-medium underline underline-offset-4 decoration-2 hover:text-primary/90"
              >
                <Plus className="h-4 w-4" /> Add Subject
              </button>

              <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-input bg-secondary text-secondary-foreground px-3 py-2 text-sm shadow-sm hover:bg-secondary/90">
                <Paperclip className="h-4 w-4" />
                <span>{reportName ? reportName : "Upload Report"}</span>
                <input type="file" className="hidden" onChange={onUpload} />
              </label>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:justify-end">
              <Button variant="secondary">Continue</Button>
              <Button
                onClick={() => {
                  const _ = sgpa; // trigger memo
                }}
              >
                Analyze
              </Button>
            </div>

            {sgpa !== null && (
              <div className="mt-5 rounded-md bg-secondary/60 px-4 py-3 text-sm text-foreground">
                Estimated SGPA based on entered grades: <strong>{sgpa}</strong>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
