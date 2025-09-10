interface StatisticsItem {
  label: string;
  count: number;
}
function StatisticsItem({ count, label }: StatisticsItem) {
  return (
    <div className="flex-1/2 bg-orange-400 space-y-4 text-white p-4 rounded-lg">
      <div className="flex gap-2 items-center">
        <div className="bg-orange-500 p-2 rounded-full">
          <img src="/people.svg" alt="" />
        </div>
        <p className="text-lg font-semibold">{label}</p>
      </div>
      <p className="text-5xl font-semibold">{count}</p>
      <p className="text-xs text-gray-200">Total {label} in the system</p>
    </div>
  );
}

export default StatisticsItem;
