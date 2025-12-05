"use client"

export default function StandPage() {
  return (
    <div className="relative min-h-screen bg-[#FDFBF7] dark:bg-[#1F1F1F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column - Main Heading */}
          <div className="lg:col-span-4">
            <h1 className="font-display text-6xl md:text-8xl font-bold leading-none text-[#3A332A] dark:text-[#EAEAEA]">
              WHAT
              <br />
              WE
              <br />
              STAND
              <br />
              FOR
            </h1>
          </div>

          {/* Right Column - Content */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Left Content */}
                <div className="space-y-12">
                  <div>
                    <h2 className="text-sm font-bold tracking-widest uppercase mb-4 text-[#3A332A] dark:text-[#EAEAEA]">
                  <a href="/">    OUR PHILOSOPHY </a>
                    </h2>
                    <p className="text-lg leading-relaxed mb-6 text-[#3A332A] dark:text-[#EAEAEA]">
                      Flux is more than a deployment platform—it's a community united by shared values and a passion for
                      seamless development. Our culture is rooted in learning, creativity, and an unwavering respect for
                      the craft.
                    </p>
                    <p className="text-lg leading-relaxed text-[#3A332A] dark:text-[#EAEAEA]">
                      Inspired by the elegance of simplicity and forward-thinking technology, Flux creates workflows
                      that breathe, adapt, and regenerate—offering both powerful functionality and a lasting positive
                      impact on developer productivity.
                    </p>
                  </div>
                  <div className="pt-8">
                    <div className="border-t border-[#3A332A] dark:border-[#555555] w-32 mb-8" />
                    <p className="font-display text-5xl text-[#3A332A] dark:text-[#EAEAEA]">流動性</p>
                    <p className="text-xs tracking-widest text-[#3A332A]/70 dark:text-[#EAEAEA]/70">(FLUIDITY) Site made by Yusuf Malik XI-2 05/12/2025.</p>
                  </div>
                </div>

                {/* Right Content - Image with Badges */}
                <div className="relative">
                  <img
                    alt="A serene traditional Japanese room with sliding paper doors and a person meditating"
                    className="w-full h-auto object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPCXfEmrm7_VaQzrh9a_uZ4Za6qkmO-dmMbVzUKHERziZ0gUmqzqWRjySKHbhKi96xitMWq2_mAQnjjF4JHxSR01Rcrcx78BKlhj3JrvtJpefkGwnmiXWyyt42EWVpgD7RMUzF-yP78PRUuhgCaUwYDOcHlGl0LU-6yr7UR64EgNGNeqUuvQ4iAMnagkp3Ay2N7KR7cMuNArEQJ1PMD7I6gx1k973TkV4WsQE_71ocbkT6ynNpWPG9Pi8JPONqeOVXI4XrrDcC8HY"
                  />
                  {/* Winner Badges */}
                  <div className="absolute top-0 right-0 -mr-4 flex flex-col space-y-2">
                    <div className="bg-white dark:bg-zinc-800 p-2 shadow-lg">
                      <p className="font-bold text-lg text-[#3A332A] dark:text-[#EAEAEA]">w.</p>
                      <p
                        className="text-sm tracking-wider text-[#3A332A]/80 dark:text-[#EAEAEA]/80 mt-2"
                        style={{
                          writingMode: "vertical-rl",
                          transform: "rotate(180deg)",
                        }}
                      > <a href="/features">
                        Go Features</a>
                      </p>
                    </div>
                    <div className="bg-white dark:bg-zinc-800 p-2 shadow-lg">
                      <p className="font-bold text-lg text-[#3A332A] dark:text-[#EAEAEA]">w.</p>
                      <p
                        className="text-sm tracking-wider text-[#3A332A]/80 dark:text-[#EAEAEA]/80 mt-2"
                        style={{
                          writingMode: "vertical-rl",
                          transform: "rotate(180deg)",
                        }} 
                      > <a href="/">
                        Go Back</a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Values Section */}
            <div className="mt-16 lg:mt-24">
              <h3 className="text-sm font-bold tracking-widest uppercase mb-6 text-[#3A332A] dark:text-[#EAEAEA]">
                KEY VALUES
              </h3>
              <div className="space-y-4">
                <div className="border-t border-[#3A332A] dark:border-[#555555] pt-4">
                  <p className="text-lg text-[#3A332A] dark:text-[#EAEAEA]">Regeneration</p>
                </div>
                <div className="border-t border-[#3A332A] dark:border-[#555555] pt-4">
                  <p className="text-lg text-[#3A332A] dark:text-[#EAEAEA]">Innovation</p>
                </div>
                <div className="border-t border-[#3A332A] dark:border-[#555555] pt-4">
                  <p className="text-lg text-[#3A332A] dark:text-[#EAEAEA]">Sustainability</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
