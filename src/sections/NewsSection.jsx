import FeaturedCard from "../components/FeaturedCard";

const NewsSection = () => {
  return (
    <div>
      <span
        className=" relative inline-flex items-center gap-1.5 bg-blue-500 md:px-8 md:mx-75  text-white text-[11px] font-semibold py-1.25 pr-4 pl-5 rounded-r-md tracking-wide"
        style={{
          clipPath: "polygon(12px 0%, 100% 0%, 100% 100%, 12px 100%, 0% 50%)",
        }}
      >
        <i className="ti ti-rosette-discount text-[12px]" aria-hidden="true" />
        Latest News
      </span>
      <div className="flex flex-col md:flex-row gap-5 md:gap-20 max-w-7xl mx-auto  py-5">
        <FeaturedCard
          title="NEET 2027 Registration Open"
          description="Master arithmetic for NEET 2026."
          image="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFwZXJzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
          buttonText="View PYQs"
          isRecommended={false}
          isTrnding={false}
          news={true}
        />
        <FeaturedCard
          title="NEET 2023 Results Declared"
          description="Explore the most recent NEET 2023."
          image="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFwZXJzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
          buttonText="View PYQs"
          isRecommended={false}
          isTrnding={false}
          news={true}
        />
        <FeaturedCard
          title="NEET 2027 Registration Open"
          description="Explore the most recent NEET 2023."
          image="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFwZXJzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
          buttonText="View PYQs"
          isRecommended={false}
          isTrnding={false}
          news={true}
        />
      </div>
    </div>
  );
};

export default NewsSection;
