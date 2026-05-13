"use client";

interface AdSlotProps {
  format?: "banner" | "rectangle" | "leaderboard";
  className?: string;
}

export default function AdSlot({ format = "banner", className = "" }: AdSlotProps) {
  const sizes: Record<string, string> = {
    banner: "min-h-[90px]",
    rectangle: "min-h-[250px]",
    leaderboard: "min-h-[90px]",
  };

  return (
    <div className={`ad-slot ${sizes[format]} ${className}`}>
      {/* Replace with Google Adsense code:
          <ins class="adsbygoogle"
               style="display:block"
               data-ad-client="ca-pub-XXXXXXXX"
               data-ad-slot="XXXXXXXX"
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
          <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
      */}
      <span>Ad Space</span>
    </div>
  );
}
