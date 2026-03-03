import { useMemo } from "react";

export default function StatsCards({ students }) {
  const stats = useMemo(() => {
    const total = students.length;

    const levels = students.reduce((acc, student) => {
      acc[student.level] = (acc[student.level] || 0) + 1;
      return acc;
    }, {});

    return { total, levels };
  }, [students]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
      <div className="bg-white dark:bg-slate-800 p-4 sm:p-6 rounded-xl shadow-sm border dark:border-slate-700">
        <p className="text-xs sm:text-sm text-slate-500">Total Students</p>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-2">
          {stats.total}
        </h2>
      </div>

      {["100", "200", "300", "400"].map((lvl) => (
        <div
          key={lvl}
          className="bg-white dark:bg-slate-800 p-4 sm:p-6 rounded-xl shadow-sm border dark:border-slate-700"
        >
          <p className="text-xs sm:text-sm text-slate-500">{lvl} Level</p>
          <h2 className="text-xl sm:text-2xl font-bold text-blue-700 dark:text-blue-400 mt-2">
            {stats.levels[lvl] || 0}
          </h2>
        </div>
      ))}
    </div>
  );
}
