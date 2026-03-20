import React, { useEffect, useState, useMemo } from "react";
import { 
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, 
  BarChart, Bar, ResponsiveContainer, Legend, Cell 
} from "recharts";

interface Sale {
  id: number;
  quantity: number;
  total_amount: string | number;
  sale_date: string;
}

interface Feed {
  id: number;
  name: string;
  price_per_bag: number;
  sales: Sale[]; 
}

const FeedChart = () => {
  const [feeds, setFeeds] = useState<Feed[]>([]);
  const [loading, setLoading] = useState(true);

  // Define colors as constants for consistency
  const COLORS = {
    BEST: "#10b981",
    MID: "#6366f1",
    LEAST: "#ef4444",
    BAGS: "#f59e0b",
    LINE: "#4f46e5"
  };

  useEffect(() => {
    fetch("/api/feeds")
      .then((res) => res.json())
      .then((data) => {
        setFeeds(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error:", err);
        setLoading(false);
      });
  }, []);

  const productPerformance = useMemo(() => {
    const summary: Record<string, { totalRevenue: number; totalVolume: number }> = {};
    feeds.forEach((feed) => {
      if (!summary[feed.name]) {
        summary[feed.name] = { totalRevenue: 0, totalVolume: 0 };
      }
      const revenue = (feed.sales || []).reduce((sum, s) => sum + Number(s.total_amount || 0), 0);
      const volume = (feed.sales || []).reduce((sum, s) => sum + Number(s.quantity || 0), 0);
      summary[feed.name].totalRevenue += revenue;
      summary[feed.name].totalVolume += volume;
    });

    return Object.entries(summary)
      .map(([name, data]) => ({
        name,
        totalRevenue: data.totalRevenue,
        totalVolume: data.totalVolume,
      }))
      .sort((a, b) => b.totalRevenue - a.totalRevenue);
  }, [feeds]);

  const trendData = useMemo(() => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthlyData = months.map(month => ({ month, total: 0 }));
    feeds.forEach(feed => {
      (feed.sales || []).forEach(sale => {
        const date = new Date(sale.sale_date);
        const monthIndex = date.getMonth();
        if (monthlyData[monthIndex]) {
          monthlyData[monthIndex].total += Number(sale.total_amount || 0);
        }
      });
    });
    return monthlyData.filter(m => m.total > 0);
  }, [feeds]);

  const formatCurrency = (value: any) => `₱${Number(value).toLocaleString()}`;

  if (loading) return <div style={{ padding: "50px", textAlign: "center", fontSize: "12px" }}>Loading Dashboard...</div>;

  return (
    <div style={{ display: "grid", gap: "40px" }}>
      
      {/* REVENUE TREND */}
      <div style={{ height: 280 }}>
        <h3 style={{ marginBottom: "10px", fontSize: "0.9rem", color: "#4b5563" }}>Monthly Revenue Trend of All Feeds</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData} margin={{ left: 30, right: 10 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 9 }} />
            <YAxis tickFormatter={formatCurrency} tick={{ fontSize: 9 }} width={70} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: '10px' }} formatter={formatCurrency} />
            <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
            <Line type="monotone" dataKey="total" name="Revenue" stroke={COLORS.LINE} strokeWidth={2} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* PRODUCT PERFORMANCE */}
      <div style={{ height: 380 }}>
        <h3 style={{ marginBottom: "10px", fontSize: "0.9rem", color: "#4b5563" }}>Product Performance of Each Feeds</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={productPerformance} margin={{ bottom: 60, left: 30, right: 10 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              angle={-45} 
              textAnchor="end" 
              interval={0} 
              tick={{ fontSize: 9 }} 
              height={50}
            />
            {/* Left Y-Axis: Revenue */}
            <YAxis 
              yAxisId="left" 
              tickFormatter={formatCurrency} 
              tick={{ fontSize: 9 }} 
              width={75} 
              axisLine={false} 
              tickLine={false} 
            />
            {/* Right Y-Axis: Quantity */}
            <YAxis 
              yAxisId="right" 
              orientation="right" 
              tick={{ fontSize: 9 }} 
              width={35} 
              axisLine={false} 
              tickLine={false} 
            />
            
            <Tooltip 
              contentStyle={{ fontSize: '10px' }}
              formatter={(value, name) => name === "Total Revenue" ? formatCurrency(value) : `${value} bags`}
            />
            
            <Legend 
              verticalAlign="top" 
              align="center"
              wrapperStyle={{ fontSize: '10px', paddingBottom: '20px' }} 
            />
            
            <Bar yAxisId="left" dataKey="totalRevenue" name="Total Revenue" radius={[3, 3, 0, 0]}>
              {productPerformance.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={index === 0 ? COLORS.BEST : index === productPerformance.length - 1 ? COLORS.LEAST : COLORS.MID} 
                />
              ))}
            </Bar>

            <Bar yAxisId="right" dataKey="totalVolume" name="Bags Sold" fill={COLORS.BAGS} radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FeedChart;