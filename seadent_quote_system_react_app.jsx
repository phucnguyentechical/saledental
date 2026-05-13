import React from "react";

export default function App() {
  const [search, setSearch] = React.useState("");
  const [globalDiscount, setGlobalDiscount] = React.useState(10);

  const products = [
    {
      id: 1,
      name: "Planmeca Compact i5",
      category: "Dental Unit",
      price: 450000000,
      stock: 3,
    },
    {
      id: 2,
      name: "Belmont Clesta eIII",
      category: "Dental Unit",
      price: 390000000,
      stock: 2,
    },
    {
      id: 3,
      name: "Durr VS 1200",
      category: "Suction",
      price: 89000000,
      stock: 8,
    },
    {
      id: 4,
      name: "Melag Vacuklav",
      category: "Sterilization",
      price: 125000000,
      stock: 4,
    },
  ];

  const [discounts, setDiscounts] = React.useState({});

  const formatPrice = (value) => {
    return new Intl.NumberFormat("vi-VN").format(value) + " đ";
  };

  const getDiscount = (id) => {
    return discounts[id] ?? globalDiscount;
  };

  const updateDiscount = (id, value) => {
    setDiscounts({
      ...discounts,
      [id]: Number(value),
    });
  };

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalValue = filteredProducts.reduce((acc, item) => {
    const discount = getDiscount(item.id);
    return acc + (item.price - (item.price * discount) / 100);
  }, 0);

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white p-6">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">

          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-orange-500/20 flex items-center justify-center text-3xl font-bold text-orange-400">
              S
            </div>

            <div>
              <h1 className="text-4xl font-bold tracking-tight">
                SEADENT Quote Center
              </h1>

              <p className="text-gray-400 mt-2">
                Internal Pricing & Quotation Dashboard
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="bg-[#141b2d] border border-white/5 rounded-3xl p-5 min-w-[180px]">
              <div className="text-sm text-gray-400">
                Products
              </div>

              <div className="text-3xl font-bold mt-3">
                {products.length}
              </div>
            </div>

            <div className="bg-[#141b2d] border border-white/5 rounded-3xl p-5 min-w-[180px]">
              <div className="text-sm text-gray-400">
                Quote Total
              </div>

              <div className="text-xl font-bold mt-3 text-green-400">
                {formatPrice(totalValue)}
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-5 mb-8">

          <div className="lg:col-span-3 bg-[#141b2d] border border-white/5 rounded-3xl p-5">
            <input
              type="text"
              placeholder="Search product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#1b2337] border border-white/5 rounded-2xl px-5 py-4 outline-none text-white"
            />
          </div>

          <div className="bg-[#141b2d] border border-white/5 rounded-3xl p-5">
            <div className="text-sm text-gray-400 mb-3">
              Default Discount
            </div>

            <div className="flex items-center gap-3">
              <input
                type="number"
                value={globalDiscount}
                onChange={(e) => setGlobalDiscount(Number(e.target.value))}
                className="w-full bg-[#1b2337] border border-white/5 rounded-2xl px-4 py-3 outline-none"
              />

              <span className="text-lg">%</span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto bg-[#141b2d] border border-white/5 rounded-3xl">

          <table className="w-full min-w-[1000px]">

            <thead>
              <tr className="border-b border-white/5 text-gray-400 text-sm">
                <th className="text-left p-5">Product</th>
                <th className="text-left p-5">Category</th>
                <th className="text-left p-5">Stock</th>
                <th className="text-left p-5">List Price</th>
                <th className="text-left p-5">Discount</th>
                <th className="text-left p-5">Final Price</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((item) => {
                const discount = getDiscount(item.id);

                const finalPrice =
                  item.price - (item.price * discount) / 100;

                return (
                  <tr
                    key={item.id}
                    className="border-b border-white/5 hover:bg-white/5 transition"
                  >
                    <td className="p-5">
                      <div className="font-semibold text-lg">
                        {item.name}
                      </div>
                    </td>

                    <td className="p-5">
                      <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-sm">
                        {item.category}
                      </span>
                    </td>

                    <td className="p-5 text-gray-300">
                      {item.stock}
                    </td>

                    <td className="p-5 font-semibold">
                      {formatPrice(item.price)}
                    </td>

                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <input
                          type="number"
                          value={discount}
                          onChange={(e) =>
                            updateDiscount(item.id, e.target.value)
                          }
                          className="w-24 bg-[#1b2337] border border-white/5 rounded-xl px-3 py-2 outline-none"
                        />

                        <span>%</span>
                      </div>
                    </td>

                    <td className="p-5 text-green-400 font-bold text-lg">
                      {formatPrice(finalPrice)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-8">

          <div className="bg-[#141b2d] border border-white/5 rounded-3xl p-6">
            <div className="text-xl font-bold mb-3">
              PDF Export
            </div>

            <div className="text-gray-400 text-sm leading-7">
              Generate professional quotation PDF with customer information, company logo and signature.
            </div>
          </div>

          <div className="bg-[#141b2d] border border-white/5 rounded-3xl p-6">
            <div className="text-xl font-bold mb-3">
              Google Sheets Sync
            </div>

            <div className="text-gray-400 text-sm leading-7">
              Auto update product pricing directly from Google Sheets.
            </div>
          </div>

          <div className="bg-[#141b2d] border border-white/5 rounded-3xl p-6">
            <div className="text-xl font-bold mb-3">
              Admin Dashboard
            </div>

            <div className="text-gray-400 text-sm leading-7">
              Manage products, pricing, quotation history and customers.
            </div>
          </div>
        </div>

        <div className="mt-10 text-center text-gray-500 text-sm pb-6">
          SEADENT Quote Center © 2026
        </div>
      </div>
    </div>
  );
}
