import OtherCaseStudies from "../CaseStudyMainV2/OtherCaseStudies";
import ProjectCTA from "../CaseStudyMainV2/ProjectCTA";
import HeroSection from "./HeroSection";
import KeyResults from "./KeyResults";
import InsightSection from "./InsightSection";
import Approach from "./Approach";
import TrafficComparison from "./TrafficComparison";
import AISearch from "./AISearch";
import Testimonial from "./Testimonial";
import Takeaways from "./Takeaways";
import FAQ from "../PerformanceMarketing/FAQ";
import { caseStudySubData } from "./data";

export default function CaseStudySubV2() {
  return (
    <>
      <HeroSection />
      <KeyResults />
      <InsightSection {...caseStudySubData.challenge} />
      <Approach />
      <TrafficComparison />
      <AISearch />
      <InsightSection {...caseStudySubData.results} />
      <Testimonial />
      <Takeaways />
      <FAQ data={caseStudySubData.faq} defActive="1" fullSpace page="service" />
      <div className="container">
        <hr className="border-black/10" />
      </div>
      <div className="pt-120">
        <OtherCaseStudies data={caseStudySubData.otherCaseStudies} />
      </div>
      <ProjectCTA data={caseStudySubData.projectCTA} />
    </>
  );
}
