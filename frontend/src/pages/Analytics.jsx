import { Navigate } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";

import PageTransition from "../components/common/PageTransition";

import ConfidenceChart from "../components/analytics/ConfidenceChart";
import SkillsChart from "../components/analytics/SkillsChart";
import InsightsCard from "../components/analytics/InsightsCard";
import PredictionSummary from "../components/analytics/PredictionSummary";

import useResumeStore from "../store/useResumeStore";

export default function Analytics() {
    const analysis =
        useResumeStore(
            (state) => state.analysis
        );

    if (!analysis) {
        return (
            <Navigate to="/upload" />
        );
    }

    const highestConfidence =
        analysis.recommendedRoles?.[0]
            ?.confidence || 0;

    return (
        <DashboardLayout>
            <PageTransition>
                <div className="space-y-8">
                    <div>
                        <h1 className="text-4xl font-bold">
                            Analytics
                        </h1>

                        <p className="opacity-70 mt-2">
                            Deep insights from your
                            resume analysis.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        <InsightsCard
                            title="Skills Found"
                            value={
                                analysis.skills.length
                            }
                            description="Total extracted skills."
                        />

                        <InsightsCard
                            title="Top Confidence"
                            value={`${(
                                highestConfidence *
                                100
                            ).toFixed(1)}%`}
                            description="Highest prediction confidence."
                        />

                        <InsightsCard
                            title="Recommended Role"
                            value={
                                analysis.recommendedRole
                            }
                            description="Best matching role."
                        />
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">
                        <ConfidenceChart
                            data={
                                analysis.recommendedRoles
                            }
                        />

                        <SkillsChart
                            skills={
                                analysis.skills
                            }
                        />
                    </div>

                    <PredictionSummary
                        predictions={
                            analysis.recommendedRoles
                        }
                    />
                </div>
            </PageTransition>
        </DashboardLayout>
    );
}