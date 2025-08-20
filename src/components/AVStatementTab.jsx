import { useState, useEffect } from "react";
import { AlertTriangle } from "lucide-react";

const AVStatementTab = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [pageStates, setPageStates] = useState({
    cover: false,
    page1: false,
    page2: false,
    page3: false,
    page4: false,
    page5: false,
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const togglePage = (page) => {
    console.log(`Toggled page: ${page}`);
    setPageStates((prev) => ({
      ...prev,
      [page]: !prev[page],
    }));
  };

  // Sample page content - you can replace these with your actual content
  const pageContent = {
    page1: "Page 1 Content",
    page2: "Page 2 Content",
    page3: "Page 3 Content",
    page4: "Page 4 Content",
    page5: "Page 5 Content",
    page6: "Page 6 Content",
    page7: "Page 7 Content",
    page8: "Page 8 Content",
    page9: "Page 9 Content",
    page10: "Page 10 Content",
  };

  const PageContent = ({ content }) => (
    <div className="absolute inset-0 flex items-center justify-center text-gray-800 font-mono text-sm  ">
      <div className="p-4 text-center">{content}</div>
    </div>
  );

  const EdgeShading = () => (
    <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-transparent to-black/10 rounded-r-md" />
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center transition-colors duration-300 font-mono bg-gray-100 text-gray-900">
      {/* Mobile Warning */}
      {isMobile && (
        <div className="fixed inset-0 flex flex-col items-center justify-center gap-8 p-8 text-center z-50  bg-gray-100">
          <AlertTriangle size={160} className="text-yellow-500" />
          <div>
            <p className="text-lg">
              This web application is not optimized for mobile.
            </p>
            <p className="text-lg">
              Please visit it on a desktop computer for the best experience.
            </p>
          </div>
        </div>
      )}

      {/* Flip Book */}
      <div className="relative" style={{ perspective: "2000px" }}>
        <div
          className={`relative transition-transform duration-1000 ${
            pageStates.cover ? "translate-x-36" : ""
          }`}
          style={{ width: "298px", height: "420px" }}
        >
          {/* Front Cover */}
          <div
            className={`absolute inset-0 flex items-center justify-center rounded-l-sm rounded-r-md shadow-lg cursor-pointer transition-all duration-700 ${
              pageStates.cover ? "z-10" : "z-50"
            }`}
            style={{
              transformOrigin: "center left",
              transform: pageStates.cover
                ? "rotateY(-180deg)"
                : "rotateY(0deg)",
            }}
            onClick={() => togglePage("cover")}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-black/20 rounded-l-sm rounded-r-md" />
            <div className="text-white text-xl font-bold z-10">Flip Book</div>
          </div>

          {/* Page 1 */}
          <div
            className={`absolute bg-white rounded-r-md shadow-md transition-transform duration-500 ${
              pageStates.page1 ? "z-30" : "z-40"
            }`}
            style={{
              width: "288px",
              height: "400px",
              top: "10px",
              left: "1px",
              transformOrigin: "left",
              transformStyle: "preserve-3d",
              transform: pageStates.page1
                ? "rotateY(-180deg)"
                : "rotateY(0deg)",
            }}
          >
            {/* Front of Page 1 */}
            <div
              className="absolute inset-0 cursor-pointer rounded-r-md overflow-hidden"
              style={{ backfaceVisibility: "hidden" }}
              onClick={() => togglePage("page1")}
            >
              <EdgeShading />
              <PageContent content={pageContent.page1} />
            </div>

            {/* Back of Page 1 */}
            <div
              className="absolute inset-0 cursor-pointer rounded-l-md overflow-hidden"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
              onClick={() => togglePage("page1")}
            >
              <EdgeShading />
              <PageContent content={pageContent.page2} />
            </div>
          </div>

          {/* Page 2 */}
          <div
            className={`absolute bg-white rounded-r-md shadow-md transition-transform duration-500 ${
              pageStates.page2 ? "z-40" : "z-30"
            }`}
            style={{
              width: "288px",
              height: "400px",
              top: "10px",
              left: "1px",
              transformOrigin: "left",
              transformStyle: "preserve-3d",
              transform: pageStates.page2
                ? "rotateY(-180deg)"
                : "rotateY(0deg)",
            }}
          >
            {/* Front of Page 2 */}
            <div
              className="absolute inset-0 cursor-pointer rounded-r-md overflow-hidden"
              style={{ backfaceVisibility: "hidden" }}
              onClick={() => togglePage("page2")}
            >
              <EdgeShading />
              <PageContent content={pageContent.page3} />
            </div>

            {/* Back of Page 2 */}
            <div
              className="absolute inset-0 cursor-pointer rounded-l-md overflow-hidden"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
              onClick={() => togglePage("page2")}
            >
              <EdgeShading />
              <PageContent content={pageContent.page4} />
            </div>
          </div>

          {/* Page 3 */}
          <div
            className={`absolute bg-white rounded-r-md shadow-md transition-transform duration-500 ${
              pageStates.page3 ? "z-30" : "z-20"
            }`}
            style={{
              width: "288px",
              height: "400px",
              top: "10px",
              left: "1px",
              transformOrigin: "left",
              transformStyle: "preserve-3d",
              transform: pageStates.page3
                ? "rotateY(-180deg)"
                : "rotateY(0deg)",
            }}
          >
            {/* Front of Page 3 */}
            <div
              className="absolute inset-0 cursor-pointer rounded-r-md overflow-hidden"
              style={{ backfaceVisibility: "hidden" }}
              onClick={() => togglePage("page3")}
            >
              <EdgeShading />
              <PageContent content={pageContent.page5} />
            </div>

            {/* Back of Page 3 */}
            <div
              className="absolute inset-0 cursor-pointer rounded-l-md overflow-hidden"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
              onClick={() => togglePage("page3")}
            >
              <EdgeShading />
              <PageContent content={pageContent.page6} />
            </div>
          </div>

          {/* Page 4 */}
          <div
            className={`absolute bg-white rounded-r-md shadow-md transition-transform duration-500 ${
              pageStates.page4 ? "z-40" : "z-20"
            }`}
            style={{
              width: "288px",
              height: "400px",
              top: "10px",
              left: "1px",
              transformOrigin: "left",
              transformStyle: "preserve-3d",
              transform: pageStates.page4
                ? "rotateY(-180deg)"
                : "rotateY(0deg)",
            }}
          >
            {/* Front of Page 4 */}
            <div
              className="absolute inset-0 cursor-pointer rounded-r-md overflow-hidden"
              style={{ backfaceVisibility: "hidden" }}
              onClick={() => togglePage("page4")}
            >
              <EdgeShading />
              <PageContent content={pageContent.page7} />
            </div>

            {/* Back of Page 4 */}
            <div
              className="absolute inset-0 cursor-pointer rounded-l-md overflow-hidden"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
              onClick={() => togglePage("page4")}
            >
              <EdgeShading />
              <PageContent content={pageContent.page8} />
            </div>
          </div>

          {/* Page 5 */}
          <div
            className={`absolute bg-white rounded-r-md shadow-md transition-transform duration-500 ${
              pageStates.page5 ? "z-50" : "z-10"
            }`}
            style={{
              width: "288px",
              height: "400px",
              top: "10px",
              left: "1px",
              transformOrigin: "left",
              transformStyle: "preserve-3d",
              transform: pageStates.page5
                ? "rotateY(-180deg)"
                : "rotateY(0deg)",
            }}
          >
            {/* Front of Page 5 */}
            <div
              className="absolute inset-0 cursor-pointer rounded-r-md overflow-hidden"
              style={{ backfaceVisibility: "hidden" }}
              onClick={() => togglePage("page5")}
            >
              <EdgeShading />
              <PageContent content={pageContent.page9} />
            </div>

            {/* Back of Page 5 */}
            <div
              className="absolute inset-0 cursor-pointer rounded-l-md overflow-hidden"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
              onClick={() => togglePage("page5")}
            >
              <EdgeShading />
              <PageContent content={pageContent.page10} />
            </div>
          </div>

          {/* Back Cover */}
          <div className="absolute inset-0 rounded-l-sm rounded-r-md shadow-lg -z-10">
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-black/20 rounded-l-sm rounded-r-md" />
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-8 text-center text-sm opacity-70">
        <p>Click on the cover and pages to flip through the book</p>
      </div>
    </div>
  );
};

export default AVStatementTab;
