import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

export default function ReportsPage() {
  // Mock Data as per requirements
  const salesData = [
    { name: 'Dec 11', sales: 1200 },
    { name: 'Dec 12', sales: 2100 },
    { name: 'Dec 13', sales: 800 },
    { name: 'Dec 14', sales: 1600 },
    { name: 'Dec 15', sales: 900 },
    { name: 'Dec 16', sales: 2400 },
    { name: 'Dec 17', sales: 3450 },
  ];

  const categoryData = [
    { name: 'Hats', value: 1250 },
    { name: 'Dresses', value: 5890 },
    { name: 'Bags', value: 3200 },
    { name: 'Tops', value: 2110 },
  ];

  const COLORS = ['#000000', '#444444', '#888888', '#CCCCCC'];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-display font-bold uppercase mb-8">Analytics Dashboard</h1>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="rounded-none border-2 border-black">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold uppercase text-muted-foreground">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black">$12,450</div>
            </CardContent>
          </Card>
          <Card className="rounded-none border-2 border-black">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold uppercase text-muted-foreground">Orders Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black">23</div>
            </CardContent>
          </Card>
          <Card className="rounded-none border-2 border-black">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold uppercase text-muted-foreground">Month Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black">456</div>
            </CardContent>
          </Card>
          <Card className="rounded-none border-2 border-black">
             <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold uppercase text-muted-foreground">Avg Order Value</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-black">$85.50</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          
          {/* Sales Chart */}
          <div className="border p-6 rounded-none bg-white">
             <h3 className="font-bold uppercase mb-6 text-lg">Sales (Last 7 Days)</h3>
             <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="sales" stroke="#000000" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
             </div>
          </div>

          {/* Category Performance */}
          <div className="border p-6 rounded-none bg-white">
             <h3 className="font-bold uppercase mb-6 text-lg">Revenue by Category</h3>
             <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#000000" />
                  </BarChart>
                </ResponsiveContainer>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="border p-6 rounded-none">
              <h3 className="font-bold uppercase mb-4 text-lg border-b pb-2">Inventory Health</h3>
              <ul className="space-y-4">
                 <li className="flex justify-between">
                    <span>Total Products</span>
                    <span className="font-bold">48</span>
                 </li>
                 <li className="flex justify-between text-green-600">
                    <span>In Stock</span>
                    <span className="font-bold">35</span>
                 </li>
                 <li className="flex justify-between text-orange-600">
                    <span>Low Stock</span>
                    <span className="font-bold">8</span>
                 </li>
                 <li className="flex justify-between text-red-600">
                    <span>Out of Stock</span>
                    <span className="font-bold">5</span>
                 </li>
              </ul>
           </div>

           <div className="border p-6 rounded-none">
              <h3 className="font-bold uppercase mb-4 text-lg border-b pb-2">Top Selling Products</h3>
               <ul className="space-y-4">
                 <li className="flex justify-between items-center text-sm">
                    <span className="truncate max-w-[150px]">Basic White T-Shirt</span>
                    <span className="font-bold">200 sold</span>
                 </li>
                 <li className="flex justify-between items-center text-sm">
                    <span className="truncate max-w-[150px]">Baseball Cap Classic</span>
                    <span className="font-bold">120 sold</span>
                 </li>
                 <li className="flex justify-between items-center text-sm">
                    <span className="truncate max-w-[150px]">Summer Floral Dress</span>
                    <span className="font-bold">34 sold</span>
                 </li>
              </ul>
           </div>

           <div className="border p-6 rounded-none">
              <h3 className="font-bold uppercase mb-4 text-lg border-b pb-2">Customer Behavior</h3>
              <ul className="space-y-4">
                 <li className="flex justify-between">
                    <span>Cart Abandonment</span>
                    <span className="font-bold text-red-500">23%</span>
                 </li>
                 <li className="flex justify-between">
                    <span>Repeat Customer Rate</span>
                    <span className="font-bold">18%</span>
                 </li>
                 <li className="flex justify-between">
                    <span>Avg. Session Duration</span>
                    <span className="font-bold">4m 32s</span>
                 </li>
              </ul>
           </div>
        </div>
      </div>
    </Layout>
  );
}
