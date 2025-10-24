import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

interface Donation {
  id: string;
  campaign_id: string;
  donor_id: string;
  amount: number;
  donor_name: string;
  donor_email: string;
  message: string | null;
  payment_id: string;
  payment_status: string;
  is_anonymous: boolean;
  created_at: string;
}

export function Dashboard() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDonations = async () => {
      const { data, error } = await supabase
        .from("donations")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching donations:", error);
      } else {
        setDonations(data);
      }
      setLoading(false);
    };

    fetchDonations();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading donations...</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 mt-20">Donations Dashboard</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              {/*<th className="px-4 py-2 border">ID</th>
              <th className="px-4 py-2 border">Campaign ID</th>
              <th className="px-4 py-2 border">Donor ID</th>*/}
              <th className="px-4 py-2 border">Amount</th>
              <th className="px-4 py-2 border">Donor Name</th>
              <th className="px-4 py-2 border">Donor Email</th>
              <th className="px-4 py-2 border">Message</th>
              {/*<th className="px-4 py-2 border">Payment ID</th>*/}
              <th className="px-4 py-2 border">Payment Status</th>
              <th className="px-4 py-2 border">Anonymous</th>
              <th className="px-4 py-2 border">Created At</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((donation) => (
              <tr key={donation.id} className="hover:bg-gray-50">
               {/* <td className="px-4 py-2 border">{donation.id}</td>
                <td className="px-4 py-2 border">{donation.campaign_id}</td>
                <td className="px-4 py-2 border">{donation.donor_id}</td>*/}
                <td className="px-4 py-2 border">{donation.amount}</td>
                <td className="px-4 py-2 border">{donation.donor_name}</td>
                <td className="px-4 py-2 border">{donation.donor_email}</td>
                <td className="px-4 py-2 border">{donation.message || "-"}</td>
                {/*<td className="px-4 py-2 border">{donation.payment_id}</td>*/}
                <td className="px-4 py-2 border">{donation.payment_status}</td>
                <td className="px-4 py-2 border">{donation.is_anonymous ? "Yes" : "No"}</td>
                <td className="px-4 py-2 border">{new Date(donation.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
