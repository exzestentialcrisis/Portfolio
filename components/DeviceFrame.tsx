import Image from "next/image";
import type { ShowcaseVisual } from "@/data/projects";

type DeviceFrameProps = ShowcaseVisual & { priority?: boolean };

function Screen({ alt, src, placeholder, sizes, priority }: Omit<DeviceFrameProps, "device"> & { sizes: string }) {
  return (
    <div className="relative size-full overflow-hidden bg-[#111118]">
      {src ? (
        <Image alt={alt} className="object-cover" fill priority={priority} sizes={sizes} src={src} />
      ) : (
        <div className="grid size-full place-items-center border border-dashed border-white/15 bg-[linear-gradient(145deg,rgba(255,141,199,.08),transparent_45%)] p-5 text-center">
          <div>
            <span className="mb-2 block text-[10px] font-black tracking-[0.18em] text-accent uppercase">Screenshot needed</span>
            <span className="block break-all font-mono text-[10px] leading-relaxed text-muted">{placeholder}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function PhoneFrame(props: Omit<DeviceFrameProps, "device">) {
  return <div className="relative aspect-[9/19] w-[clamp(150px,17vw,230px)] max-w-full rounded-[2.2rem] border-[6px] border-[#292932] bg-[#292932] p-1 shadow-2xl shadow-black/40 max-md:w-[min(42vw,190px)] max-[380px]:w-[min(40vw,150px)]"><span className="absolute top-3 left-1/2 z-10 h-4 w-16 max-w-[55%] -translate-x-1/2 rounded-full bg-[#09090d]" aria-hidden="true" /><div className="size-full overflow-hidden rounded-[1.7rem]"><Screen {...props} sizes="(max-width: 768px) 45vw, 230px" /></div></div>;
}

export function BrowserFrame(props: Omit<DeviceFrameProps, "device">) {
  return <div className="w-[min(58vw,760px)] max-w-full overflow-hidden rounded-xl border border-white/15 bg-[#22222c] shadow-2xl shadow-black/50 max-md:w-full"><div className="flex h-8 items-center gap-1.5 border-b border-white/10 px-3" aria-hidden="true"><span className="size-2 rounded-full bg-accent/70" /><span className="size-2 rounded-full bg-white/20" /><span className="size-2 rounded-full bg-white/20" /><span className="ml-3 h-3 flex-1 rounded-full bg-black/20" /></div><div className="aspect-video"><Screen {...props} sizes="(max-width: 768px) 92vw, 760px" /></div></div>;
}

function TabletFrame(props: Omit<DeviceFrameProps, "device">) {
  return <div className="aspect-[4/3] w-[min(50vw,640px)] rounded-[1.6rem] border-[8px] border-[#292932] bg-[#292932] p-1 shadow-2xl shadow-black/40 max-md:w-full"><div className="size-full overflow-hidden rounded-xl"><Screen {...props} sizes="(max-width: 768px) 92vw, 640px" /></div></div>;
}

function WatchFrame(props: Omit<DeviceFrameProps, "device">) {
  return <div className="relative w-[clamp(100px,10vw,145px)] py-10 before:absolute before:inset-x-[32%] before:inset-y-0 before:rounded-3xl before:bg-[#24242d]"><div className="relative aspect-square overflow-hidden rounded-[2rem] border-[6px] border-[#34343d] bg-[#111118] shadow-2xl shadow-black/40"><Screen {...props} sizes="145px" /></div></div>;
}

export function DeviceFrame({ device, ...props }: DeviceFrameProps) {
  if (device === "phone") return <PhoneFrame {...props} />;
  if (device === "browser") return <BrowserFrame {...props} />;
  if (device === "tablet") return <TabletFrame {...props} />;
  if (device === "laptop") return <BrowserFrame {...props} />;
  return <WatchFrame {...props} />;
}
