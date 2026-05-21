export default function ShortsPage() {

  const shorts = [
    {
      title: "React in 30 Seconds",
      video:
        "https://www.w3schools.com/html/mov_bbb.mp4",
    },

    {
      title: "Next.js Tips",
      video:
        "https://www.w3schools.com/html/movie.mp4",
    },
  ];

  return (
    <div className="bg-black min-h-screen text-white ml-64 pt-24 px-10">

      <h1 className="text-4xl font-bold mb-10">
        Shorts
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {shorts.map((short, index) => (

          <div
            key={index}
            className="bg-zinc-900 p-5 rounded-2xl"
          >

            <video
              controls
              className="w-full h-[500px] object-cover rounded-xl"
            >
              <source src={short.video} />
            </video>

            <h2 className="text-2xl mt-4">
              {short.title}
            </h2>

          </div>

        ))}

      </div>

    </div>
  );
}