export default function ElizabethMartinsSuppliesWebsite() {
  const categories = [
    {
      title: 'Office Supplies',
      image:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Cleaning Supplies',
      image:
        'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Restaurant Supplies',
      image:
        'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Packaging Supplies',
      image:
        'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Safety Supplies',
      image:
        'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  const popular = [
    {
      title: 'Copy Paper Boxes',
      image:
        'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Trash Bags Bulk',
      image:
        'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Cleaning Spray Cases',
      image:
        'https://images.unsplash.com/photo-1603712725038-e9334ae8f39f?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Takeout Containers',
      image:
        'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Gloves & Paper Towels',
      image:
        'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-700 to-green-500 text-3xl shadow-md">
              🚚
            </div>
            <div>
              <h1 className="text-2xl font-extrabold leading-tight text-blue-900">
                Elizabeth Martins
              </h1>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-extrabold leading-tight text-green-600">
                  Supplies
                </span>
                <span className="hidden h-px w-20 bg-green-400 md:block" />
              </div>
              <p className="text-xs text-slate-600 md:text-sm">
                Fast, reliable supply delivery in Riverdale and nearby areas
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-lg font-semibold text-slate-700 lg:flex">
            <a href="#" className="text-blue-700 underline decoration-2 underline-offset-8">Home</a>
            <a href="#categories" className="hover:text-blue-700">Shop Supplies</a>
            <a href="#delivery" className="hover:text-blue-700">Delivery Areas</a>
            <a href="#about" className="hover:text-blue-700">About Us</a>
            <a href="#contact" className="hover:text-blue-700">Contact</a>
          </nav>

          <div className="flex items-center gap-6">
            <p className="hidden text-lg text-slate-600 xl:block">6801 Kenilworth Ave, Riverdale</p>
            <button className="rounded-xl bg-green-500 px-6 py-3 text-lg font-bold text-white shadow-lg transition hover:scale-105 hover:bg-green-600">
              Order Now
            </button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div
          className="relative min-h-[680px] bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(rgba(17, 37, 64, 0.68), rgba(17, 37, 64, 0.45)), url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80')",
          }}
        >
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">
            <div className="pt-8 text-white">
              <h2 className="max-w-2xl text-5xl font-extrabold leading-tight md:text-6xl">
                Supply Delivery Made Easy
              </h2>
              <p className="mt-6 max-w-xl text-xl leading-8 text-slate-100 md:text-2xl">
                Get business, cleaning, packaging, and everyday supplies delivered quickly from Elizabeth Martins Supplies.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <button className="rounded-xl bg-green-500 px-8 py-4 text-xl font-bold text-white shadow-xl transition hover:scale-105 hover:bg-green-600">
                  Shop Now
                </button>
                <button className="rounded-xl bg-white px-8 py-4 text-xl font-bold text-blue-900 shadow-xl transition hover:scale-105 hover:bg-slate-100">
                  Request Delivery
                </button>
              </div>
            </div>

            <div className="relative hidden h-full items-end justify-center lg:flex">
              <div className="absolute bottom-0 right-8 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
              <div className="relative w-full max-w-xl">
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2 mt-10 rounded-2xl bg-white/95 p-3 shadow-2xl">
                    <img
                      src="https://images.unsplash.com/photo-1584473457409-ce83f6a65f7b?auto=format&fit=crop&w=1200&q=80"
                      alt="Boxes"
                      className="h-48 w-full rounded-xl object-cover"
                    />
                  </div>
                  <div className="rounded-2xl bg-white/95 p-3 shadow-2xl">
                    <img
                      src="https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=1200&q=80"
                      alt="Sprays"
                      className="h-48 w-full rounded-xl object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <h3 className="text-center text-4xl font-extrabold text-blue-900">Shop by Category</h3>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((item) => (
            <div
              key={item.title}
              className="overflow-hidden rounded-2xl bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <img src={item.image} alt={item.title} className="h-44 w-full object-cover" />
              <div className="p-5 text-center text-2xl font-bold text-blue-900">{item.title}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-300" />
            <h3 className="text-center text-4xl font-extrabold text-blue-900">Popular Deliveries</h3>
            <div className="h-px flex-1 bg-slate-300" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {popular.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-2xl bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <img src={item.image} alt={item.title} className="h-40 w-full object-cover" />
                <div className="p-5 text-center text-2xl font-bold text-blue-900">{item.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="delivery" className="bg-slate-100 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <h3 className="flex items-center gap-3 text-4xl font-extrabold text-blue-900">
              <span className="text-4xl">🚚</span>
              Fast Local Delivery
            </h3>
            <ul className="mt-8 space-y-5 text-2xl text-slate-700">
              <li className="flex items-center gap-3"><span className="text-green-600">✔</span> Same-Day & Next-Day Service</li>
              <li className="flex items-center gap-3"><span className="text-green-600">✔</span> Business & Residential Delivery</li>
              <li className="flex items-center gap-3"><span className="text-green-600">✔</span> Bulk Orders Welcome</li>
              <li className="flex items-center gap-3"><span className="text-green-600">✔</span> Serving Riverdale & Nearby Areas</li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-[2rem] bg-white p-4 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=80"
              alt="Delivery worker with boxes"
              className="h-[360px] w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>
      </section>

      <section id="about" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-300" />
            <h3 className="text-4xl font-extrabold text-blue-900">About Elizabeth Martins Supplies</h3>
            <div className="h-px flex-1 bg-slate-300" />
          </div>
          <p className="text-2xl leading-10 text-slate-700">
            Your trusted local supply delivery service in Riverdale. We provide fast, dependable supplies for offices, schools, restaurants, and more.
          </p>
        </div>
      </section>

      <footer id="contact" className="bg-blue-950 py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-3 lg:px-10">
          <div>
            <h4 className="text-3xl font-extrabold">Elizabeth Martins Supplies</h4>
            <p className="mt-4 text-lg text-slate-200">Fast, reliable local supply delivery.</p>
          </div>
          <div>
            <h5 className="text-2xl font-bold">Contact</h5>
            <p className="mt-4 text-lg text-slate-200">6801 Kenilworth Ave, Riverdale</p>
            <p className="mt-2 text-lg text-slate-200">Phone: (301) 555-0199</p>
            <p className="mt-2 text-lg text-slate-200">Email: orders@elizabethmartinssupplies.com</p>
          </div>
          <div>
            <h5 className="text-2xl font-bold">Hours</h5>
            <p className="mt-4 text-lg text-slate-200">Mon - Fri: 8:00 AM - 6:00 PM</p>
            <p className="mt-2 text-lg text-slate-200">Sat: 9:00 AM - 3:00 PM</p>
            <p className="mt-2 text-lg text-slate-200">Sun: Closed</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
