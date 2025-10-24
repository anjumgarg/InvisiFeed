"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useParams } from "next/navigation";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useSession } from "next-auth/react";

export default function UserRatingsGraph() {
  const { data: session } = useSession();
  const owner = session?.user;
  const [ratings, setRatings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRatings = async () => {
      try {
        const response = await axios.get(`/api/get-user-ratings`);
        setRatings(response.data.data);
      } catch (error) {
        setError("Failed to fetch ratings");
        console.error("Error fetching ratings:", error);
      } finally {
        setLoading(false);
      }
    };

    if (owner?.username) {
      fetchRatings();
    }
  }, [owner]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="flex items-center space-x-2 text-red-500">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>Loading ratings...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-400 mb-2">Error</h2>
          <p className="text-gray-400">{error}</p>
        </div>
      </div>
    );
  }

  if (!ratings || ratings.totalFeedbacks === 0) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-500 mb-2 animate-pulse">
            No Ratings Found
          </h2>
          <p className="text-gray-400">
            This business hasn't received any ratings yet.
          </p>
        </div>
      </div>
    );
  }

  const ratingLabels = {
    satisfactionRating: "Satisfaction",
    communicationRating: "Communication",
    qualityOfServiceRating: "Quality of Service",
    valueForMoneyRating: "Value for Money",
    recommendRating: "Recommendation",
    overAllRating: "Overall Rating",
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] py-4 sm:py-12 px-2 sm:px-4">
      <Card className="w-full max-w-6xl mx-auto bg-gradient-to-br from-[#0A0A0A]/80 to-[#0A0A0A]/50 backdrop-blur-sm border-red-500/20 hover:border-red-400/40 transition-all duration-300 group relative overflow-hidden hover:shadow-lg hover:shadow-red-500/10">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="relative">
          <CardHeader className="border-b border-red-500/30 px-3 sm:px-6">
            <CardTitle className="text-base sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent text-center sm:text-left animate-pulse">
              Average Ratings for {owner.businessName}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-3 sm:p-6">
            <div className="space-y-4 sm:space-y-6">
              {Object.entries(ratingLabels).map(([key, label]) => (
                <div key={key} className="space-y-2">
                  <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-1 sm:gap-2">
                    <span className="text-gray-300 text-xs sm:text-base order-1 sm:order-none text-center sm:text-left">
                      {label}
                    </span>
                    <span className="text-red-500 font-semibold text-sm sm:text-lg order-2 sm:order-none">
                      {ratings.averageRatings[key].toFixed(1)}/5
                    </span>
                  </div>
                  <Progress
                    value={(ratings.averageRatings[key] / 5) * 100}
                    className="h-2 sm:h-3 bg-gradient-to-r from-gray-800 to-gray-700 [&>div]:bg-gradient-to-r [&>div]:from-red-500 [&>div]:to-red-600"
                  />
                </div>
              ))}
              <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-red-500/30">
                <p className="text-gray-400 text-xs sm:text-base text-center">
                  Based on {ratings.totalFeedbacks} feedback
                  {ratings.totalFeedbacks !== 1 ? "s" : ""}
                </p>
              </div>
            </div>
          </CardContent>
        </div>
      </Card>
    </div>
  );
}
