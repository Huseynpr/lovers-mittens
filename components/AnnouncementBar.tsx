import { Icon } from "./Icon";

export function AnnouncementBar() {
  return (
    <div
      className="text-center py-2.5 px-4 flex items-center justify-center flex-wrap gap-x-2 gap-y-1"
      style={{ background: "linear-gradient(90deg, #065f46 0%, #059669 50%, #065f46 100%)" }}
    >
      <Icon name="snowflake" size={13} className="text-gold shrink-0" />
      <span className="inline-flex items-center flex-wrap justify-center gap-1.5 text-[13px] md:text-[14px] font-bold text-white tracking-wide">
        <span
          className="inline-flex items-center rounded-full px-2.5 py-0.5 font-extrabold text-[11.5px] md:text-[12.5px]"
          style={{ backgroundColor: "#facc15", color: "#111827" }}
        >
          FREE US SHIPPING
        </span>
        <span>• 4–9 Day Tracked Delivery • Gift-Ready 🎁</span>
      </span>
      <Icon name="snowflake" size={13} className="text-gold shrink-0" />
    </div>
  );
}
