
import React from "react";

const TaskSummary = ({ completedCount, pendingCount }) => {
  return (
    <div className="flex justify-between text-sm text-slate-600 mb-4 px-1">
      <p>✅ Completed: <span className="font-medium text-green-600">{completedCount}</span></p>
      <p>🕒 Pending: <span className="font-medium text-orange-600">{pendingCount}</span></p>
      
    </div>
  );
};

export default TaskSummary;
