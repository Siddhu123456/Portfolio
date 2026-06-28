import useCountUp from "../hooks/useCountUp";
import useReveal from "../hooks/useReveal";

export default function StatCard({ count, label }) {
  const revealRef = useReveal();
  const [countRef, value] = useCountUp(count);

  return (
    <div
      ref={revealRef}
      className="bg-[#12161F] border border-[#22283A] rounded-[14px] p-6 text-left h-full flex flex-col justify-center"
    >
      <div
        ref={countRef}
        className="font-mono text-[clamp(1.6rem,4vw,2.2rem)] text-[#00E5A8] font-semibold"
      >
        {value}
      </div>
      <div className="text-[#8B92A3] text-[0.85rem] mt-1">{label}</div>
    </div>
  );
}