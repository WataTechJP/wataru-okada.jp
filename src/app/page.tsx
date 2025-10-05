import Image from "next/image";
import Card from "@/components/ui/Card";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <div className="relative overflow-hidden mt-40">
        <div className="group">
          <div className="opacity-0 transform translate-y-10 transition-all duration-700 ease-in-out group-hover:opacity-100 group-hover:translate-y-0 text-center justify-center">
            <div
              className="text-5xl md:text-7xl opacity-0 transform translate-y-10 transition-all duration-700 ease-in-out group-hover:opacity-100 group-hover:translate-y-0"
              style={{
                textShadow: "0 2px 4px yellow",
                WebkitTextStroke: "1px black",
              }}
            >
              <h1>Welcome to My World</h1>
              <div className="text-4xl my-8">
                <p>
                  Wishing you the greatest discoveries and understanding of me.
                  <br />- Wataru Okada
                </p>
                <div className="inline-flex justify-center text-xl my-7 text-yellow-500">
                  <p className="text-2xl">
                    Scroll down to see more!
                    <br />↓
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative overflow-hidden mt-40">
          <div className="group">
            <div className="opacity-0 transform translate-y-10 transition-all duration-700 ease-in-out group-hover:opacity-100 group-hover:translate-y-0">
              <Card>
                <div className="flex flex-col justify-center items-center text-center text-black text-5xl border-b-2 border-red-800">
                  <h1>Greeting</h1>
                </div>
                <div className="flex flex-row text-center items-center gap-4 pb-2">
                  <div className="flex items-center justify-center">
                    <Image
                      className="rounded-3xl"
                      src="/images/image2.jpg"
                      alt="profile"
                      width={300}
                      height={300}
                    />
                    <div className="text-black p-4">
                      <div className="text-gray-700 text-2xl mt-5">
                        <p>
                          Thanks for visiting my website!
                          <br /> I am a full-stack web developer with a passion
                          for building beautiful and functional websites. I
                          specialize in front-end development, but I am also
                          comfortable working on the back-end.
                          <br /> I am always looking for new opportunities to
                          learn and grow as a developer. Feel free to reach out
                          if you have any questions or would like to collaborate
                          on a project.
                        </p>
                      </div>
                      <br />
                      <h2 className="text-4xl">Wataru Okada</h2>
                      <h3>Full-Stack Web Developer</h3>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
        <div className="relative overflow-hidden mt-40">
          <div className="group">
            <div className="opacity-0 transform translate-y-10 transition-all duration-700 ease-in-out group-hover:opacity-100 group-hover:translate-y-0">
              <Card>
                <div className="flex flex-col justify-center items-center text-center text-black text-5xl border-b-2 border-red-800">
                  <h1>Profile</h1>
                </div>
                <div className="flex flex-row text-center items-center gap-4 pb-2">
                  <div className="flex items-center justify-center">
                    <div className="text-black p-4">
                      <div className="text-gray-700 text-2xl mt-5">
                        <p>
                          Thanks for visiting my website!
                          <br /> I am a full-stack web developer with a passion
                          for building beautiful and functional websites. I
                          specialize in front-end development, but I am also
                          comfortable working on the back-end.
                          <br /> I am always looking for new opportunities to
                          learn and grow as a developer. Feel free to reach out
                          if you have any questions or would like to collaborate
                          on a project.
                        </p>
                      </div>
                    </div>
                    <Image
                      className="rounded-3xl mt-2"
                      src="/images/profImage3.jpg"
                      alt="profile"
                      width={300}
                      height={300}
                    />
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
