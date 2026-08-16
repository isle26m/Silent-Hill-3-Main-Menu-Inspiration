import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState, useEffect } from "react";
import heather from "../assets/heather.jpg";
import douglas from "../assets/douglas.jpg";
import claudia from "../assets/claudia.jpg";
import vincent from "../assets/vincent.jpg";

gsap.registerPlugin(useGSAP);

function App() {
  const [goBack, setGoBack] = useState(false);
  const [showStory, setShowStory] = useState(false);
  const [showHeather, setShowHeather] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(0);
  const mainUi = ["The Story", "Main Characters", "Free Download"];
  const [ui, setUi] = useState(mainUi);
  const textRefs = useRef([]);
  const mainRef = useRef(null);

  const switchSfx = useRef(null);
  const enterSfx = useRef(null);

  const characters = [
    {
      name: "Heather Mason",
      role: "The main protagonist of Silent Hill 3.",
      image: heather,
    },
    {
      name: "Douglas Cartland",
      role: "Private investigator hired to find Heather.",
      image: douglas,
    },
    {
      name: "Claudia Wolf",
      role: "High priestess of the Order.",
      image: claudia,
    },
    {
      name: "Vincent Smith",
      role: "A priest of the Order with ambiguous motives.",
      image: vincent,
    },
  ];

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.focus();
    }
  }, []);

  useGSAP(() => {
    textRefs.current.forEach((el, i) => {
      if (!el) return;

      if (hoveredIndex === i) {
        gsap.to(el, {
          color: "#EA3333",
          duration: 0.5,
          repeat: -1,
          yoyo: true,
          ease: "linear",
          overwrite: "auto",
        });
      } else {
        gsap.killTweensOf(el);
        gsap.to(el, {
          color: "#c0c5c0",
          duration: 0,
          overwrite: "auto",
        });
      }
    });
  }, [hoveredIndex]);

  const handleSoundSwitch = () => {
    if (switchSfx.current) {
      switchSfx.current.currentTime = 0;
      switchSfx.current
        .play()
        .catch((error) => console.log("Audio prevented:", error));
    }
  };

  const handleSoundEnter = () => {
    if (enterSfx.current) {
      enterSfx.current.currentTime = 0;
      enterSfx.current
        .play()
        .catch((error) => console.log("Audio prevented:", error));
    }

    if (ui.length === 1) {
      if (goBack && hoveredIndex === 0) {
        setUi(mainUi);
        setShowStory(false);
        setShowHeather(false);
        setGoBack(false);
        setHoveredIndex(0);
      }
      return;
    }

    if (hoveredIndex === 2) {
      window.open(
        "https://steamrip.com/silent-hill-3-free-download/",
        "_blank"
      );
      return;
    }

    if (hoveredIndex === 0 && !goBack) {
      setShowStory(true);
      setUi(["Go Back"]);
      setGoBack(true);
      setHoveredIndex(0);
    }

    if (hoveredIndex === 1 && !goBack) {
      setShowHeather(true);
      setUi(["Go Back"]);
      setGoBack(true);
      setHoveredIndex(0);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      setHoveredIndex((prev) => (prev + 1) % ui.length);
      handleSoundSwitch();
    } else if (e.key === "ArrowUp") {
      setHoveredIndex((prev) => (prev - 1 + ui.length) % ui.length);
      handleSoundSwitch();
    }
    if (e.key === "Enter") {
      handleSoundEnter();
    }
    if(e.key == "Escape") window.close();
  };

  return (
    <main
      ref={mainRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative min-h-svh w-screen bg-[url('../assets/bg.jpg')] bg-cover bg-center outline-none overflow-x-hidden overflow-y-auto font-serif"
    >
      <div className="pointer-events-none fixed inset-0 z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/50 to-black/95"></div>
      
      <div className="pointer-events-none fixed inset-0 z-20 opacity-[0.15] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <audio src="../sounds/switch.wav" ref={switchSfx}></audio>
      <audio src="../sounds/enter.wav" ref={enterSfx}></audio>

      <div className="relative z-30 flex flex-col w-full min-h-svh justify-between items-center py-12 px-4 md:px-12 lg:px-24 gap-8 md:gap-16">
        <div className="flex-1 flex items-center justify-center w-full">
          {goBack && showHeather && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 w-full max-w-7xl mx-auto text-center">
              {characters.map((char, idx) => (
                <div
                  key={idx}
                  className="group flex flex-col items-center justify-between bg-zinc-950/90 border-2 border-[#EA3333]/40 hover:border-[#EA3333] p-5 backdrop-blur-md shadow-[0_0_15px_rgba(0,0,0,0.9)] relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(#EA3333_1px,transparent_1px)] [background-size:8px_8px] opacity-10 pointer-events-none"></div>

                  <div className="w-full flex justify-center overflow-hidden border-b border-[#EA3333]/20 pb-4 relative">
                    <img
                      src={char.image}
                      alt={char.name}
                      className="h-48 sm:h-56 lg:h-64 object-contain filter contrast-150 grayscale-[0.5] sepia-[0.35] brightness-90 group-hover:grayscale-0 group-hover:brightness-100"
                    />
                  </div>

                  <div className="flex flex-col items-center mt-4 z-10">
                    <h2 className="text-xl sm:text-2xl font-black uppercase tracking-widest text-[#d8d3c5] group-hover:text-[#EA3333] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                      {char.name}
                    </h2>
                    <p className="text-xs sm:text-sm mt-2 max-w-xs text-[#a39e93] font-mono leading-relaxed italic border-t border-zinc-800 pt-2 w-full">
                      {char.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
          {goBack && showStory && (
            <div className="flex flex-col lg:flex-row justify-between items-center bg-zinc-950/90 border-2 border-[#EA3333] p-8 md:p-12 backdrop-blur-md w-full max-w-5xl mx-auto text-center lg:text-left gap-8 shadow-[0_0_30px_rgba(234,51,51,0.25)] relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#EA3333_1px,transparent_1px)] [background-size:12px_12px] opacity-10 pointer-events-none"></div>

              <h1 className="font-black text-4xl sm:text-6xl lg:text-7xl shrink-0 text-[#d8d3c5] uppercase tracking-wider border-b-2 border-[#EA3333]/50 lg:border-none pb-4 lg:pb-0 drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] z-10">
                THE STORY
                <br className="hidden sm:inline" /> BEHIND
              </h1>

              <div className="relative z-10 max-w-2xl border-l-0 lg:border-l-2 lg:border-[#EA3333]/40 lg:pl-8">
                <p className="text-sm sm:text-base md:text-lg text-[#c5c0b3] leading-relaxed font-mono tracking-tight text-justify drop-shadow-[0_1px_2px_rgba(0,0,0,1)]">
                  Silent Hill 3 follows <span className="text-[#EA3333] font-bold underline decoration-[#EA3333]/50">Heather Mason</span>, a teenage girl haunted by terrifying nightmares who discovers she is tied to a malevolent cult bent on birthing a dark deity.
                </p>
                <p className="text-sm sm:text-base md:text-lg text-[#a8a396] leading-relaxed font-mono tracking-tight text-justify mt-4 drop-shadow-[0_1px_2px_rgba(0,0,0,1)]">
                  After her father is murdered, she travels to the foggy town of Silent Hill, confronting repressed memories and grotesque monsters to uncover the shocking truth of her true identity and defeat the cult's sinister plans.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 sm:gap-6 text-xl sm:text-3xl md:text-5xl tracking-widest text-center pt-6 font-bold uppercase">
          {ui.map((e, i) => (
            <div key={i}>
              <h1
                ref={(el) => (textRefs.current[i] = el)}
                onMouseEnter={() => {
                  setHoveredIndex(i);
                  handleSoundSwitch();
                }}
                onClick={() => {
                  setHoveredIndex(i);
                  handleSoundEnter();
                }}
                className="ui cursor-pointer select-none py-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
              >
                {e}
              </h1>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default App;