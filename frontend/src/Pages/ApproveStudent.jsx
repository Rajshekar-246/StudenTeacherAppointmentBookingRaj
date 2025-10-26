import React, { useEffect } from "react";

function ApproveStudent() {
  useEffect(() => {
    // Disable scroll only on this component
    document.body.style.overflow = "hidden";

    // Re-enable scroll when leaving this page
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="flex min-h-screen justify-center items-center dark:bg-slate-900">
      <div className="text-4xl font-medium text-center px-6">
        You Are Not Approved By Admin
      </div>
    </div>
  );
}

export default ApproveStudent;
