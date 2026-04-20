import { Card, CardHeader, CardBody } from '@heroui/card';
import { Button } from '@heroui/button';
import { Divider } from '@heroui/divider';

export default function Index() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Welcome Section */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Portal Dashboard</h1>
          <p className="text-gray-500 text-lg mt-1 font-medium">Manage your resale inventory and categories with precision.</p>
        </div>
        <div className="flex gap-3">
          <Button color="primary" variant="shadow" size="lg" className="font-semibold">Quick Action</Button>
          <Button variant="bordered" size="lg" className="font-semibold">Data Export</Button>
        </div>
      </section>

      <Divider />

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-gradient-to-br from-blue-50 to-white">
          <CardBody className="p-8">
            <p className="text-sm font-bold text-blue-600 uppercase tracking-widest">Total Products</p>
            <div className="flex items-baseline gap-2 mt-3">
              <p className="text-5xl font-black text-blue-900">1,284</p>
              <span className="text-sm font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">+12%</span>
            </div>
            <p className="text-xs text-blue-500 font-medium mt-6 uppercase tracking-tighter">Updated 2 mins ago</p>
          </CardBody>
        </Card>

        <Card className="border-none shadow-sm bg-gradient-to-br from-purple-50 to-white">
          <CardBody className="p-8">
            <p className="text-sm font-bold text-purple-600 uppercase tracking-widest">Active Categories</p>
            <div className="flex items-baseline gap-2 mt-3">
              <p className="text-5xl font-black text-purple-900">24</p>
              <span className="text-sm font-bold text-purple-600 bg-purple-100 px-2 py-1 rounded-full">Stable</span>
            </div>
            <p className="text-xs text-purple-500 font-medium mt-6 uppercase tracking-tighter">3 newly added this week</p>
          </CardBody>
        </Card>

        <Card className="border-none shadow-sm bg-gradient-to-br from-indigo-50 to-white">
          <CardBody className="p-8">
            <p className="text-sm font-bold text-indigo-600 uppercase tracking-widest">Platform Status</p>
            <div className="flex items-baseline gap-2 mt-3">
              <p className="text-4xl font-black text-indigo-900">Optimal</p>
            </div>
            <p className="text-xs text-indigo-500 font-medium mt-6 uppercase tracking-tighter">Latency: 42ms</p>
          </CardBody>
        </Card>
      </div>

      {/* Main Feature card */}
      <Card className="border-none shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
        <CardHeader className="bg-gradient-to-r from-gray-50 to-white py-6 px-8 border-b border-gray-100">
          <h2 className="font-black text-xl text-gray-800 tracking-tight">System Navigation</h2>
        </CardHeader>
        <CardBody className="p-12 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="w-20 h-20 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mx-auto mb-6 transform hover:rotate-12 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-3xl font-black text-gray-900 leading-tight">Welcome to your high-performance Portal</h3>
            <p className="text-gray-500 text-lg leading-relaxed">
              Experience the power of HeroUI v3 and Zustand persistence. 
              Manage your real estate resale ecosystem with state-of-the-art tools and lightning-fast responsiveness.
            </p>
            <div className="pt-8 flex justify-center gap-6">
              <Button href="/products" as="a" color="primary" size="lg" className="px-10 font-black shadow-lg shadow-primary/30">
                Explore Products
              </Button>
              <Button href="/categories" as="a" variant="flat" size="lg" className="px-10 font-bold text-gray-700">
                Categories
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
