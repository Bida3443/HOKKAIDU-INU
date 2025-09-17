import Image from "next/image";
import doIt from "../public/do-it-for-him.png";
import manger from "../public/manga-warrior.png";
import fierce from "../public/fierce.png";
import hokk from "../public/hokk-jailed.png";
import sketch from "../public/sketch.png";
import anime from "../public/anime-character.png";
import sniper from "../public/hokk-sniper.png";
import plus from "../public/gecko.png";
import PublicImages from "./src/components/gallery";
import x from "../public/x-icon.png";
import telegram from "../public/telegram-icon.png";
import coin from "../public/coinmarketcap-icon.png";
import hokkl from "../public/hokk-logo.png";

export default function Home() {
  return (
    <div className="relative w-full h-fit">
      <div className="relative w-full h-fit flex flex-col justify-center items-center text-black p-5">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover aspect-auto -z-10"
          autoPlay
          loop
          muted
        >
          <source src="/Bghero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="flex flex-row relative overflow-hidden gap-3">
          <div className="w-10 h-10 cursor-pointer hover:scale-105">
            <img src="/telegram-icon.png" alt="" />
          </div>
          <div className="w-10 h-10 cursor-pointer hover:scale-105">
            <img src="/x-icon.png" alt="" />
          </div>
          <div className="w-10 h-10 cursor-pointer hover:scale-105">
            <img src="/coinmarketcap-icon.png" alt="" />
          </div>
          <div className="w-10 h-10 cursor-pointer hover:scale-105">
            <img src="gecko.png" alt="" />
          </div>
        </div>
        <div className="flex flex-col justify-center items-center">
          <div className="flex justify-center items-center relative w-30 h-30 -z-10">
            <Image
              src={hokkl}
              alt=""
              className="w-full h-full animate-bounce drop-shadow-lg bg-white/30 rounded-full mt-[-10px]"
              objectFit="cover"
              fill
            />
          </div>
          <div className="flex bg-white sm:w-120 w-90 h-25 sm:text-6xl text-5xl font-bold justify-center items-center text-red-600 rounded-xl">
            HOKKAIDU INU
          </div>
          <div className="flex bg-white w-70 h-15 text-2xl font-semibold justify-center items-center mt-2 rounded-xl">
            LEGENDS NEVER DIE
          </div>
          <div className="flex bg-white w-100 h-20 text-25 justify-center items-center mt-6 text-center">
            The legendary Shiba warrior rises again. Join the community that
            never surrenders.
          </div>
        </div>
        <div className="flex md:flex-row flex-col gap-4 m-8">
          <div className="flex items-center justify-center gap-2 rounded-full text-white bg-red-500 p-1.5 font-serif pl-4 pr-4 hover:bg-amber-600">
            {" "}
            <img src="/gecko.png" alt="" width={20} height={20} />
            Buy On Uniswap
          </div>
          <div className="flex items-center justify-center gap-2 rounded-full text-white bg-amber-600 p-1.5 font-serif pl-4 pr-4 hover:bg-red-500">
            <img src="/gecko.png" alt="" width={20} height={20} />
            Dexscreener
          </div>
          <div className="flex items-center justify-center gap-2 rounded-full text-white bg-pink-500 p-1.5 font-serif pl-4 pr-4 hover:bg-blue-600">
            <img src="/gecko.png" alt="" width={20} height={20} />
            Copy Contact
          </div>
          <div className="flex items-center justify-center gap-2 rounded-full text-white bg-blue-600 p-1.5 font-serif pl-4 pr-4 hover:bg-zinc-700">
            <img src="/gecko.png" alt="" width={20} height={20} />
            CoinMarketCap
          </div>
          <div className="flex items-center justify-center gap-2 rounded-full text-white bg-zinc-700 p-1.5 font-serif pl-4 pr-4 hover:bg-pink-500">
            <img src="/gecko.png" alt="" width={20} height={20} />
            Coin Gecko
          </div>
        </div>
      </div>

      {/* second section */}

      <section className="relative w-full h-fit overflow-hidden">
        <video
          className=" absolute w-full h-full object-cover"
          autoPlay
          loop
          muted
        >
          <source src="/bgvid1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className=" relative z-10 top-0 left-0 w-full h-full flex flex-col justify-center items-center text-center mt-10">
          <h2 className="text-red-500 font-bold text-[36px] text-shadow-zinc-400 md:text-shadow-lg mb-4">
            The Epic Saga
          </h2>
          <p className="text-gray-800">
            Every legend has trials. Every trial forges greatness.
          </p>

          <div className="flex flex-col md:flex-row items-center gap-15 m-10 ">
             {/* Text Box */} 
             <div className="bg-white/40 backdrop-blur-sm p-10 rounded-xl max-w-xl md:w-1/2 mx-5 w-fit text-left tracking-4 ">
              <p className="text-red-600 mb-3 font-semibold">History</p> 
              <h2 className="text-black md:text-xl text-2xl font-bold mb-4">The Origin</h2> 
              <p className="text-black leading-relaxed"> From the chaos of the early meme wars, a Shiba warrior rose. Born of the people&apos;s will for something greater, Hokkaidu Inu took his first step into legend. </p>
               </div> {/* Image */}
              <div className="relative rounded-2xl shadow-lg bg-transparent object-contain md:w-125 w-100 md:h-140 h-80 overflow-hidden"> {/* <img src="/manga-warrior.png" alt="Manga Warrior" className="max-h-100 rounded-xl w-120" /> */} 
            <Image 
            src={manger} 
            alt="" 
            className="w-full h-full" 
            objectFit="cover" 
            fill 
            /> 
            </div> 
            </div>




          <div className="flex flex-col md:flex-row gap-15 m-10 items-center">
            <div className="relative rounded-2xl overflow-hidden md:w-125 w-100 md:h-140 h-80">
              {/* <img src="/fierce.png" alt="Manga Warrior" className="bg-cover w-full rounded-xl" /> */}

              <Image
                src={fierce}
                alt=""
                className="w-full h-full"
                objectFit="cover"
                fill
              />
            </div>
            <div>
              <div className="bg-white/40 backdrop-blur-sm p-10 rounded-xl max-w-xl text-left mx-5 w-fit  tracking-4 ">
                <p className="text-red-600 mb-3 font-semibold">Growth</p>
                <h2 className="text-black text-xl font-bold mb-4">The rise</h2>
                <p className="text-black leading-relaxed">
                  Born in the icy north, Hokkaidu Inu carried the spirit of
                  resilience. The pack gathered, loyalty grew, and a spark
                  turned into legend.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-15 m-10">
            {/* Text Box */}
            <div className="bg-white/40 backdrop-blur-sm p-10 rounded-xl max-w-xl mx-5 w-fit text-left tracking-4 ">
              <p className="text-red-600 mb-3 font-semibold">Testing</p>
              <h2 className="text-black text-xl font-bold mb-4">The Trial</h2>
              <p className="text-black leading-relaxed">
                Storms came. Markets broke. Many lost their way. But the
                faithful stood strong, knowing legends are tempered in fire.
              </p>
            </div>
            {/* Image */}
            <div className=" relative rounded-2xl overflow-hidden md:w-125 w-100 md:h-140 h-80">
              {/* <img src="/hokk-jailed.png" alt="Manga Warrior" className="max-h-100 rounded-xl w-120" /> */}

              <Image
                src={hokk}
                alt=""
                className="w-full h-full"
                objectFit="cover"
                fill
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-15 m-10 items-center">
            <div className="relative rounded-2xl md:w-150 w-100 md:h-100 h-80 overflow-hidden">
              {/* <img src="/do-it-for-him.png" alt="Manga Warrior" className="max-h-100 rounded-xl w-120" /> */}
              <Image
                src={doIt}
                alt=""
                className="w-full h-full"
                objectFit="cover"
                fill
              />
            </div>
            <div>
              <div className="bg-white/40 backdrop-blur-sm p-10 rounded-xl max-w-xl text-left mx-5 w-fit tracking-4 ">
                <p className="text-red-600 mb-3 font-semibold">Legend</p>
                <h2 className="text-black text-xl font-bold mb-4">
                  The revival
                </h2>
                <p className="text-black leading-relaxed">
                  Like a phoenix, Hokkaidu Inu rises again. Stronger, sharper,
                  unbroken — proof that true legends cannot die, only evolve.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-15 m-7"></div>
        </div>
      </section>
      {/* Another section */}
      <section className="relative overflow-hidden w-full h-full">
        <video
          className=" absolute w-full h-full object-cover"
          autoPlay
          loop
          muted
        >
          <source src="/bgvid2.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className=" relative z-10 top-0 left-0 w-full h-full flex flex-col justify-center items-center text-center pb-20">
          <h2 className="text-red-500 font-bold text-[36px] text-shadow-zinc-400 md:text-shadow-lg mb-4 mt-15">
            Why Hokkaidu Inu?
          </h2>
          <p className="text-gray-800 sm:w-220 w-100">
            HOKK represents the fusion of art and finance, community and
            culture. We&apos;re not just building a token - we&apos;re crafting a legend
            that will echo through the ages.
          </p>

          <div className="flex flex-col sm:flex-row gap-10 mt-15">
            <div className="overflow-hidden relative w-90 h-90 rounded-xl">
              <Image
                src={sketch}
                alt=""
                className="w-full h-full"
                objectFit=""
                fill
              />
            </div>

            <div className="overflow-hidden relative w-90 h-90 rounded-xl">
              <Image
                src={anime}
                alt=""
                className="w-full h-full"
                objectFit=""
                fill
              />
            </div>
            <div className="overflow-hidden relative w-90 h-90 rounded-xl">
              <Image
                src={sniper}
                alt=""
                className="w-full h-full"
                objectFit=""
                fill
              />
            </div>
          </div>
        </div>
      </section>

      {/* Another section here */}

      <section className="bg-pink-50 relative overflow-hidden w-full h-fit  bg-cover">
        <div className=" relative z-10 top-0 left-0 w-full h-full flex flex-col justify-center items-center text-center">
          <h2 className="text-black font-bold text-[36px] mb-4 mt-15">
            Tokenomics
          </h2>
          <p className="text-gray-800 :sm:w-220 w-100">
            Built for the community, secured for eternity. No tricks, no traps -
            just pure legendary economics..
          </p>

          <div className="flex flex-col sm:flex-row gap-10 mt-15">
            <div className="flex flex-col border-3 w-50 h-70 items-center rounded-2xl bg-white">
              <div className=" flex justify-center items-center relative w-10 h-10 border-2 rounded-full bg-red-300 mb-7 mt-7">
                <Image
                  src={plus}
                  alt=""
                  className="w-full h-full"
                  objectFit="cover"
                  fill
                />
              </div>
              <h5 className="text-black mb-5">Total supply</h5>
              <h2 className="text-red-500 font-bold text-[24px] mb-7">
                1 BILLION
              </h2>
              <p className="text-gray-400">
                Fixed supply, no <br /> inflation
              </p>
            </div>
            <div>
              <div className="flex flex-col border-3 w-50 h-70 items-center rounded-2xl bg-white">
                <div className=" flex justify-center items-center relative w-10 h-10 border-2 rounded-full bg-red-300 mb-7 mt-7">
                  <Image
                    src={plus}
                    alt=""
                    className="w-full h-full"
                    objectFit="cover"
                    fill
                  />
                </div>
                <h5 className="text-black mb-5">Liquidity</h5>
                <h2 className="text-red-500 font-bold text-[24px] mb-7">
                  BURNED
                </h2>
                <p className="text-gray-400">
                  Permanently locked <br /> forever
                </p>
              </div>
            </div>
            <div>
              <div className="flex flex-col border-3 w-50 h-70 items-center rounded-2xl bg-white">
                <div className=" flex justify-center items-center relative w-10 h-10 border-2 rounded-full bg-red-300 mb-7 mt-7">
                  <Image
                    src={plus}
                    alt=""
                    className="w-full h-full"
                    objectFit="cover"
                    fill
                  />
                </div>
                <h5 className="text-black mb-5">Contract</h5>
                <h2 className="text-red-500 font-bold text-[24px] mb-7">
                  RENOUNCED
                </h2>
                <p className="text-gray-400">
                  Fully decentralized
                  <br /> ownership
                </p>
              </div>
            </div>
            <div>
              <div className="flex flex-col border-3 w-50 h-70 items-center rounded-2xl bg-white">
                <div className=" flex justify-center items-center relative w-10 h-10 border-2 rounded-full bg-red-300 mb-7 mt-7">
                  <Image
                    src={plus}
                    alt=""
                    className="w-full h-full"
                    objectFit="cover"
                    fill
                  />
                </div>
                <h5 className="text-black mb-5">Security</h5>
                <h2 className="text-red-500 font-bold text-[24px] mb-7">
                  VERIFIED
                </h2>
                <p className="text-gray-400">
                  Audited and battle-
                  <br /> tested
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center border-2 rounded-xl w-fit md:w-230  m-10 mb-2 bg-white">
            <h1 className="text-red-500 font-bold text-[18px] m-5">
              Contract Address
            </h1>
            <div className="bg-gray-50 text-black p-2 sm:w-200 w-100 rounded-md m-5">
              0x4f2cef6f39114ade3d8af4020fa1de1d064cadaf
            </div>
            <div className="bg-red-500 text-white m-5 p-2 sm:w-200 w-100 rounded-lg">
              Copy Contact Address
            </div>
          </div>
          <div>
            <div className="flex flex-col justify-center items-center border-2 rounded-xl h-70 mx-4 w-fit m-10 mt-6 bg-white">
              <h1 className="text-red-500 font-bold text-[18px] m-5">
                The Warrior&apos;s Code
              </h1>
              <p className="text-black text-[15px] font-serif w-fit md:w-230 ">
                Every great legend follows a code. HOKK&apos;s tokenomics embody the
                warrior spirit:
                <span className="text-red-500">
                  transparent, immutable, and community-first.
                </span>
                No hidden mechanisms, no developer advantages - just pure,
                battle-tested economics designed to reward the faithful and
                punish the weak-handed.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Another section 3 */}

      <section className="relative w-full h-fit overflow-hidden  ">
        <div className="absolute -z-10 top-0 left-0 w-full h-full">
          <video className="w-full h-full object-cover" autoPlay loop muted>
            <source src="/bgvid3.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div className="w-full h-full flex flex-col justify-center items-center py-20">
          <h1 className="font-extrabold text-white text-[34px]">
            Join the Legend
          </h1>
          <p className="font-bold text-white">
            Become part of the legendary community
          </p>
          <div className="relative z-10">
            <PublicImages />
          </div>

          <div className="flex sm:flex-row flex-col gap-5 m-10">
            <div className="bg-red-500 rounded-md w-65 h-20 text-center hover:bg-red-600">
              <h1 className="flex justify-center items-center m-2">
                Hokkaidu Inu
              </h1>
              <p className="flex justify-center items-center m-2">
                The strongest Shiba dog ever!
              </p>
            </div>
            <div className="bg-gradient-to-r from-red-300 to-red-500 hover:from-red-400 hover:to-red-700  rounded-md w-65 h-20">
              <h1 className="flex justify-center items-center m-2">
                Diamond Hands
              </h1>
              <p className="flex justify-center items-center m-2">
                Community that never surrenders
              </p>
            </div>
            <div className="bg-gradient-to-l from-pink-400  to-red-500 rounded-md w-65 h-20 hover:from-red-400 hover:to-red-700 ">
              <h1 className="flex justify-center items-center m-2">
                Legendary
              </h1>
              <p className="flex justify-center items-center m-2">
                Status achieved through trials
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center text-center border-2 rounded-xl w-fit md:w-180 h-50 m-10 mt-6 bg-white">
            <h1 className="text-red-500 font-bold text-[24px] m-5">
              Be Part of the Movement
            </h1>
            <p className="text-black text-[16px] font-serif">
              This isn&apos;t just about tokens or charts. This is about being part
              of something bigger - a cultural phenomenon that bridges art,
              community, and the future of decentralized finance.{" "}
              <span className="font-bold">The legend continues with you.</span>
            </p>
          </div>
        </div>
      </section>

      {/* another section Final */}

      <section className="bg-pink-100 relative overflow-hidden w-full bg-cover pb-3">
        <div className="flex flex-col md:flex-row relative z-10 w-full gap-10  mt-10 justify-center items-center ">
          <div className="flex flex-col items-center md:items-start md:flex-row gap-6">
            <div className="flex justify-center items-center relative w-13 h-13 border-2 rounded-full overflow-hidden">
              <Image
                src={hokkl}
                alt=""
                className="w-full h-full"
                objectFit="cover"
                fill
              />
            </div>
            <div className="flex flex-col items-center md:items-start w-full md:w-70 md:mr-5 space-y-8 text-center md:text-left">
              <div>
                <h1 className="text-black font-bold">HOKKAIDU INU</h1>
                <p className="text-red-600 text-[15px] ">LEGENDS NEVER DIE</p>
              </div>
              <p className="text-black text-[12px] leading-6 text-center md:text-start">
                From the ashes of adversity rises the ultimate warrior. Join the
                community-driven movement that&apos;s redefining what it means to be
                legendary.
              </p>
              <p className="text-black border-1 border-pink-200 bg-amber-100 w-75 justify-center text-[12px] rounded-md p-2  leading-5">
                Contract Address: <br />
                0x4f2cef6f39114ade3d8af4020fa1de1d064cadaf
              </p>
            </div>

            <div className="flex flex-col justify-center md:justify-center items-center space-y-6 md:ml-25">
              <h1 className="text-red-600 text-center font-bold">
                Quick Actions
              </h1>
              <h1 className="border-1 border-white-200 bg-white text-red-500 hover:bg-pink-300 justify-center items-center text-center w-90 h-7 rounded-md">
                Buy On Uniswap
              </h1>
              <h1 className="border-1 border-white-200 bg-white text-red-500 hover:bg-pink-300 justify-center items-center text-center w-90 h-7 rounded-md">
                Dexsreener
              </h1>
              <h1 className="border-1 border-white-200 bg-white text-red-500 hover:bg-pink-300 justify-center items-center text-center w-90 h-7 rounded-md">
                Dextools
              </h1>
              <h1 className="border-1 border-white-200 bg-white text-red-500 hover:bg-pink-300 justify-center items-center text-center w-90 h-7 rounded-md">
                Copy Contact
              </h1>
            </div>

            <div className="flex flex-col md:justify-center justify-center gap-10 md:ml-25">
              <div>
                <h1 className="text-red-600 gap-3 font-bold text-center md:text-end mb-5">
                  Join the Community
                </h1>
                <div className="flex flex-row gap-5 justify-center md:justify-end">
                  <div className="flex justify-center items-center relative w-13 h-13 border-2 rounded-full overflow-hidden">
                    <Image
                      src={telegram}
                      alt=""
                      className="w-full h-full"
                      objectFit="cover"
                      fill
                    />
                  </div>

                  <div className="flex justify-center items-center relative w-13 h-13 border-2 rounded-full overflow-hidden">
                    <Image
                      src={x}
                      alt=""
                      className="w-full h-full"
                      objectFit="cover"
                      fill
                    />
                  </div>
                </div>
              </div>
              <div>
                <h1 className="text-red-600 gap-3 font-bold mb-5">
                  Verify on Listing Platforms
                </h1>
                <div className="flex flex-row gap-5 justify-center md:justify-end">
                  <div className="flex justify-center items-center relative w-13 h-13 border-2 rounded-full overflow-hidden">
                    <Image
                      src={coin}
                      alt=""
                      className="w-full h-full"
                      objectFit="cover"
                      fill
                    />
                  </div>

                  <div className="flex justify-center items-center relative w-13 h-13 border-2 rounded-full overflow-hidden">
                    <Image
                      src={plus}
                      alt=""
                      className="w-full h-full"
                      objectFit="cover"
                      fill
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center m-10">
          <div className="flex flex-col justify-center items-center text-center border-2 rounded-xl w-220 h-35  bg-white space-y-3 border-gray-200">
            <h1 className="text-red-500 font-bold text-[18px]">
              &apos;In the realm of memes and dreams, only the legendary survive.&apos;
            </h1>
            <h2 className="text-black text-[13px]">
              Contract Renounced • Liquidity Burned • Community Owned
            </h2>
            <p className="text-black text-[14px] font-serif">
              © 2025 Hokkaidu Inu Community. Built by warriors, for warriors.
              This is not financial advice - this is legend.
            </p>
          </div>
        </div>

        <div className="flex justify-center items-center m-10">
          <div className="flex flex-col justify-center items-start text-start border-2 rounded-xl w-fit md:w-290  bg-white space-y-5 border-gray-200 p-5">
            <h1 className="text-red-500 font-bold text-[18px]">
              Important Disclaimer
            </h1>
            <h2 className="text-black text-[13px]">
              <span className="text-black font-bold">Investment Risk:</span>{" "}
              Cryptocurrency investments carry significant risk. The value of
              HOKK tokens can fluctuate dramatically and you may lose your
              entire investment. Never invest more than you can afford to lose.
            </h2>
            <h2 className="text-black text-[13px]">
              <span className="text-black font-bold">
                Not Financial Advice:
              </span>{" "}
              This website and its content are for informational purposes only
              and do not constitute financial, investment, or trading advice.
              Always conduct your own research and consult with qualified
              financial advisors.
            </h2>
            <h2 className="text-black text-[13px]">
              <span className="text-black font-bold">
                Regulatory Compliance:
              </span>{" "}
              Cryptocurrency regulations vary by jurisdiction. It is your
              responsibility to ensure compliance with local laws and
              regulations before purchasing or trading HOKK tokens.
            </h2>
            <h2 className="text-black text-[13px]">
              <span className="text-black font-bold">Community Project:</span>{" "}
              HOKK is a community-driven meme token with no intrinsic value or
              expectation of financial return. Purchase only if you understand
              and accept these risks.
            </h2>
            <h2 className="text-black text-[13px]">
              <span className="text-black font-bold">Security: </span> Always
              verify contract addresses and use reputable exchanges. Be aware of
              scams and never share your private keys or seed phrases.
            </h2>
          </div>
        </div>
      </section>
    </div>
  );
}
