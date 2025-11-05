import BarChart from "./components/BarChart";
import Header from "./components/Header";
import RecentOrder from "./components/RecentOrder";
import TopCadrs from "./components/TopCadrs";

export default function Home() {
  return (
    <main className="bg-gray-100 min-h-screen">
      <Header />
      <TopCadrs />
      <div className="p-4  grid grid-cols-1 md:grid-cols-3 gap-4">
        <BarChart />
        <RecentOrder />
      </div>
    </main>
  );
}
