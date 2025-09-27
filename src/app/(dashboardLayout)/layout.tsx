
import Sidebar from "@/components/Sidebar";
const DashboardLayout =({ children }:{ children: React.ReactNode }) => {
    return (

        <div className="flex gap-16">
            <Sidebar></Sidebar>
            {children}
        </div>



    );
}

export default DashboardLayout;