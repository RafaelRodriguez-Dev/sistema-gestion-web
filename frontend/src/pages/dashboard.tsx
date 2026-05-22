import EcommerceMetrics from "../components/ecommerce/EcommerceMetrics";
import MonthlySalesChart from "../components/ecommerce/MonthlySalesChart";
import StatisticsChart from "../components/ecommerce/StatisticsChart";
import MonthlyTarget from "../components/ecommerce/MonthlyTarget";
import RecentOrders from "../components/ecommerce/RecentOrders";
import DemographicCard from "../components/ecommerce/DemographicCard";
import PageMeta from "../components/common/PageMeta";

export default function Dashboard() {
  return (
    <>
      <PageMeta
        title="Dashboard | Decoraciones JG"
        description="Muestra informaciíon relevante de primera mano para llevar el control de tu negocio."
      />
      <main className="mx-auto max-w-(--breakpoint-2xl) p-4 pb-20 md:p-6 md:pb-6">
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          
          <EcommerceMetrics />          
          <div className="col-span-12 space-y-6 xl:col-span-7">            
            <MonthlySalesChart />
            <StatisticsChart />             
          </div>
          <div className="col-span-12 space-y-6 xl:col-span-5">
            <MonthlyTarget />    
          </div>
          <div className="col-span-12 xl:col-span-12">
          <RecentOrders />
          </div>      
            
        </div>
      </main>

    </>
  );
}
