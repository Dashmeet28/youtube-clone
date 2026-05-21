export default function SubscriptionPage() {

  const creators = [
    "CodeWithJassu",
    "Frontend Master",
    "Dev World",
    "Tech Simplified",
  ];

  return (
    <div className="bg-black min-h-screen text-white ml-64 pt-24 px-10">

      <h1 className="text-4xl font-bold mb-10">
        Subscriptions
      </h1>

      <div className="flex flex-col gap-6">

        {creators.map((creator, index) => (

          <div
            key={index}
            className="bg-zinc-900 p-5 rounded-2xl flex items-center justify-between"
          >

            <div className="flex items-center gap-5">

              <div className="w-16 h-16 rounded-full bg-gray-700"></div>

              <h2 className="text-2xl">
                {creator}
              </h2>

            </div>

            <button className="bg-red-600 px-5 py-2 rounded-full">
              Subscribed
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}